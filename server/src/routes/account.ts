import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { Response, Router } from "express";
import { products } from "../data/products";
import { AuthedRequest, requireAuth } from "../middleware/auth";

// نوع بسيط متوافق مع StoredUser في index.ts
interface UserRef {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
}

interface CartItem {
  id: string;
  productId: string;
  size: string;
  quantity: number;
}

interface Address {
  id: string;
  fullName: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
}

interface Profile {
  firstName: string;
  lastName: string;
  phone: string;
  birthDate: string;
}

interface OrderItem {
  productId: string;
  name: string;
  nameDe: string;
  size: string;
  quantity: number;
  unitPrice: number;
}

interface Order {
  id: string;
  number: string;
  createdAt: string;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  address: Address;
  paymentMethod: "cod" | "card";
}

// In-memory storage (replace with a database in production)
const carts = new Map<string, CartItem[]>();
const wishlists = new Map<string, string[]>();
const orders = new Map<string, Order[]>();
const profiles = new Map<string, Profile>();
const addresses = new Map<string, Address[]>();

const fail = (res: Response, status: number, code: string) =>
  res.status(status).json({ code });

const round = (n: number) => Math.round(n * 100) / 100;

const FREE_SHIPPING_OVER = 100;
const SHIPPING_FEE = 5;

const buildCart = (userId: string) => {
  const raw = carts.get(userId) ?? [];

  const items = raw.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? [{ ...item, product }] : [];
  });

  const subtotal = round(
    items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
  );
  const shipping =
    items.length === 0 || subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;

  return {
    items,
    count: items.reduce((sum, i) => sum + i.quantity, 0),
    subtotal,
    shipping,
    total: round(subtotal + shipping),
  };
};

const buildWishlist = (userId: string) => ({
  items: (wishlists.get(userId) ?? []).flatMap((id) => {
    const p = products.find((x) => x.id === id);
    return p ? [p] : [];
  }),
});

const parseAddress = (body: any): Omit<Address, "id"> | null => {
  const a = {
    fullName: String(body?.fullName ?? "").trim(),
    street: String(body?.street ?? "").trim(),
    city: String(body?.city ?? "").trim(),
    postalCode: String(body?.postalCode ?? "").trim(),
    country: String(body?.country ?? "").trim(),
    phone: String(body?.phone ?? "").trim(),
  };
  if (!a.fullName || !a.street || !a.city || !a.postalCode || !a.country) {
    return null;
  }
  return a;
};

export function createAccountRouter(users: UserRef[]) {
  const router = Router();

  // الحماية فقط على هذه المسارات حتى لا تتأثر /api/health وغيرها
  router.use(
    ["/cart", "/checkout", "/orders", "/wishlist", "/account"],
    requireAuth,
  );

  // ================= Cart =================

  router.get("/cart", (req: AuthedRequest, res) =>
    res.json(buildCart(req.userId!)),
  );

  router.post("/cart", (req: AuthedRequest, res) => {
    const userId = req.userId!;
    const { productId, size } = req.body ?? {};
    const quantity = Number(req.body?.quantity ?? 1);

    const product = products.find((p) => p.id === productId);
    if (!product) return fail(res, 404, "product_not_found");
    if (!product.inStock) return fail(res, 400, "out_of_stock");
    if (!product.sizes.includes(String(size))) {
      return fail(res, 400, "invalid_size");
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return fail(res, 400, "invalid_quantity");
    }

    const cart = carts.get(userId) ?? [];
    const existing = cart.find(
      (i) => i.productId === productId && i.size === size,
    );

    if (existing) {
      existing.quantity = Math.min(10, existing.quantity + quantity);
    } else {
      cart.push({ id: randomUUID(), productId, size, quantity });
    }

    carts.set(userId, cart);
    return res.status(201).json(buildCart(userId));
  });

  router.patch("/cart/:itemId", (req: AuthedRequest, res) => {
    const userId = req.userId!;
    const quantity = Number(req.body?.quantity);
    const item = carts.get(userId)?.find((i) => i.id === req.params.itemId);

    if (!item) return fail(res, 404, "cart_item_not_found");
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return fail(res, 400, "invalid_quantity");
    }

    item.quantity = quantity;
    return res.json(buildCart(userId));
  });

  router.delete("/cart/:itemId", (req: AuthedRequest, res) => {
    const userId = req.userId!;
    const cart = carts.get(userId) ?? [];
    carts.set(
      userId,
      cart.filter((i) => i.id !== req.params.itemId),
    );
    return res.json(buildCart(userId));
  });

  // ================= Checkout =================

  router.post("/checkout", (req: AuthedRequest, res) => {
    const userId = req.userId!;
    const cart = buildCart(userId);

    if (cart.items.length === 0) return fail(res, 400, "cart_empty");

    const paymentMethod = req.body?.paymentMethod;
    if (paymentMethod !== "cod" && paymentMethod !== "card") {
      return fail(res, 400, "invalid_payment_method");
    }

    // العنوان: إما addressId محفوظ أو عنوان جديد في الطلب
    let address: Address | undefined;
    if (req.body?.addressId) {
      address = addresses.get(userId)?.find((a) => a.id === req.body.addressId);
    } else {
      const parsed = parseAddress(req.body?.address);
      if (parsed) address = { id: randomUUID(), ...parsed };
    }
    if (!address) return fail(res, 400, "invalid_address");

    const order: Order = {
      id: randomUUID(),
      number: `EU-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: "processing",
      items: cart.items.map((i) => ({
        productId: i.productId,
        name: i.product.name,
        nameDe: i.product.nameDe,
        size: i.size,
        quantity: i.quantity,
        unitPrice: i.product.price,
      })),
      subtotal: cart.subtotal,
      shipping: cart.shipping,
      total: cart.total,
      address,
      paymentMethod,
    };

    orders.set(userId, [order, ...(orders.get(userId) ?? [])]);
    carts.set(userId, []);

    return res.status(201).json(order);
  });

  // ================= Orders =================

  router.get("/orders", (req: AuthedRequest, res) =>
    res.json({ items: orders.get(req.userId!) ?? [] }),
  );

  router.get("/orders/:id", (req: AuthedRequest, res) => {
    const order = orders.get(req.userId!)?.find((o) => o.id === req.params.id);
    if (!order) return fail(res, 404, "order_not_found");
    return res.json(order);
  });

  // ================= Wishlist =================

  router.get("/wishlist", (req: AuthedRequest, res) =>
    res.json(buildWishlist(req.userId!)),
  );

  router.post("/wishlist/:productId", (req: AuthedRequest, res) => {
    const userId = req.userId!;
    if (!products.some((p) => p.id === req.params.productId)) {
      return fail(res, 404, "product_not_found");
    }
    const list = wishlists.get(userId) ?? [];
    if (!list.includes(req.params.productId)) list.push(req.params.productId);
    wishlists.set(userId, list);
    return res.status(201).json(buildWishlist(userId));
  });

  router.delete("/wishlist/:productId", (req: AuthedRequest, res) => {
    const userId = req.userId!;
    wishlists.set(
      userId,
      (wishlists.get(userId) ?? []).filter((id) => id !== req.params.productId),
    );
    return res.json(buildWishlist(userId));
  });

  // ================= My info =================

  const infoOf = (user: UserRef) => ({
    username: user.username,
    email: user.email,
    ...(profiles.get(user.id) ?? {
      firstName: "",
      lastName: "",
      phone: "",
      birthDate: "",
    }),
  });

  router.get("/account/info", (req: AuthedRequest, res) => {
    const user = users.find((u) => u.id === req.userId);
    if (!user) return fail(res, 404, "user_not_found");
    return res.json(infoOf(user));
  });

  router.put("/account/info", (req: AuthedRequest, res) => {
    const user = users.find((u) => u.id === req.userId);
    if (!user) return fail(res, 404, "user_not_found");

    const email = String(req.body?.email ?? user.email)
      .trim()
      .toLowerCase();
    const username = String(req.body?.username ?? user.username).trim();

    if (!/^\S+@\S+\.\S+$/.test(email)) return fail(res, 400, "invalid_email");
    if (!username) return fail(res, 400, "missing_fields");

    const taken = users.some(
      (u) =>
        u.id !== user.id &&
        (u.email === email ||
          u.username.toLowerCase() === username.toLowerCase()),
    );
    if (taken) return fail(res, 409, "user_exists");

    user.email = email;
    user.username = username;
    profiles.set(user.id, {
      firstName: String(req.body?.firstName ?? "").trim(),
      lastName: String(req.body?.lastName ?? "").trim(),
      phone: String(req.body?.phone ?? "").trim(),
      birthDate: String(req.body?.birthDate ?? "").trim(),
    });

    return res.json(infoOf(user));
  });

  // ================= My details (addresses + password) =================

  router.get("/account/addresses", (req: AuthedRequest, res) =>
    res.json({ items: addresses.get(req.userId!) ?? [] }),
  );

  router.post("/account/addresses", (req: AuthedRequest, res) => {
    const parsed = parseAddress(req.body);
    if (!parsed) return fail(res, 400, "invalid_address");
    const list = addresses.get(req.userId!) ?? [];
    list.push({ id: randomUUID(), ...parsed });
    addresses.set(req.userId!, list);
    return res.status(201).json({ items: list });
  });

  router.delete("/account/addresses/:id", (req: AuthedRequest, res) => {
    const list = (addresses.get(req.userId!) ?? []).filter(
      (a) => a.id !== req.params.id,
    );
    addresses.set(req.userId!, list);
    return res.json({ items: list });
  });

  router.put("/account/password", async (req: AuthedRequest, res) => {
    try {
      const user = users.find((u) => u.id === req.userId);
      if (!user) return fail(res, 404, "user_not_found");

      const { currentPassword, newPassword } = req.body ?? {};
      if (!currentPassword || !newPassword) {
        return fail(res, 400, "missing_fields");
      }
      if (String(newPassword).length < 8) {
        return fail(res, 400, "weak_password_8");
      }

      const ok = await bcrypt.compare(
        String(currentPassword),
        user.passwordHash,
      );
      if (!ok) return fail(res, 401, "invalid_credentials");

      user.passwordHash = await bcrypt.hash(String(newPassword), 10);
      return res.json({ ok: true });
    } catch (error) {
      console.error("Change Password Error:", error);
      return fail(res, 500, "internal_server_error");
    }
  });

  return router;
}
