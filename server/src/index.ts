import bcrypt from "bcryptjs";
import cors from "cors";
import express, { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { createHash, randomBytes, randomUUID } from "crypto";
import homeRoutes from "./routes/home";
import searchRoutes from "./routes/search";
import productsRoutes from "./routes/products";
import { createAccountRouter } from "./routes/account";

// ==========================================
// Configuration
// ==========================================

const PORT = Number(process.env.PORT) || 5000;

const JWT_SECRET = process.env.JWT_SECRET || "change-me-in-production";

interface StoredUser {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  newsletter?: boolean;
}

// Temporary in-memory storage
// Replace with MongoDB or PostgreSQL in production.
const users: StoredUser[] = [];

const resetTokens = new Map<
  string,
  {
    userId: string;
    expires: number;
  }
>();

const hashToken = (token: string): string =>
  createHash("sha256").update(token).digest("hex");

// ==========================================
// Express App
// ==========================================

const app = express();

// ==========================================
// Middleware
// ==========================================

// CORS
app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
  }),
);

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// IMPORTANT:
// Images are handled entirely by React + Vite.
// Express does NOT serve images or static frontend assets.
// Product images are mapped in the frontend by product.id.

// ==========================================
// Public API Routes
// ==========================================

app.use("/api/home", homeRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/products", productsRoutes);

// ==========================================
// Helpers
// ==========================================

const publicUser = (user: StoredUser) => ({
  id: user.id,
  username: user.username,
  email: user.email,
});

const sign = (user: StoredUser): string =>
  jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: "7d" });

const fail = (res: Response, status: number, code: string) => {
  return res.status(status).json({ code });
};

// ==========================================
// Authentication - Register
// ==========================================

app.post("/api/auth/register", async (req: Request, res: Response) => {
  try {
    const { username, email, password, newsletter } = req.body ?? {};

    if (!email || !password) {
      return fail(res, 400, "missing_fields");
    }

    if (!/^\S+@\S+\.\S+$/.test(String(email))) {
      return fail(res, 400, "invalid_email");
    }

    if (String(password).length < 6) {
      return fail(res, 400, "weak_password");
    }

    const mail = String(email).trim().toLowerCase();

    const name = String(username ?? "").trim() || mail.split("@")[0];

    const exists = users.some(
      (user) =>
        user.email === mail ||
        user.username.toLowerCase() === name.toLowerCase(),
    );

    if (exists) {
      return fail(res, 409, "user_exists");
    }

    const passwordHash = await bcrypt.hash(String(password), 10);

    const user: StoredUser = {
      id: randomUUID(),
      username: name,
      email: mail,
      passwordHash,
      newsletter: Boolean(newsletter),
    };

    users.push(user);

    return res.status(201).json({
      token: sign(user),
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Register Error:", error);

    return fail(res, 500, "internal_server_error");
  }
});

// ==========================================
// Authentication - Login
// ==========================================

app.post("/api/auth/login", async (req: Request, res: Response) => {
  try {
    const { identifier, username, email, password } = req.body ?? {};

    const id = String(identifier ?? username ?? email ?? "")
      .trim()
      .toLowerCase();

    if (!id || !password) {
      return fail(res, 400, "missing_fields");
    }

    const user = users.find(
      (u) => u.email === id || u.username.toLowerCase() === id,
    );

    if (!user) {
      return fail(res, 401, "invalid_credentials");
    }

    const validPassword = await bcrypt.compare(
      String(password),
      user.passwordHash,
    );

    if (!validPassword) {
      return fail(res, 401, "invalid_credentials");
    }

    return res.json({
      token: sign(user),
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Login Error:", error);

    return fail(res, 500, "internal_server_error");
  }
});

// ==========================================
// Forgot Password
// ==========================================

app.post("/api/auth/forgot-password", (req: Request, res: Response) => {
  try {
    const email = String(req.body?.email ?? "")
      .trim()
      .toLowerCase();

    const user = users.find((u) => u.email === email);

    if (user) {
      const token = randomBytes(32).toString("hex");

      resetTokens.set(hashToken(token), {
        userId: user.id,
        expires: Date.now() + 60 * 60 * 1000,
      });

      // Development only
      console.log(
        `Reset link: http://localhost:5173/reset-password?token=${token}`,
      );
    }

    return res.json({ ok: true });
  } catch (error) {
    console.error("Forgot Password Error:", error);

    return fail(res, 500, "internal_server_error");
  }
});

// ==========================================
// Reset Password
// ==========================================

app.post("/api/auth/reset-password", async (req: Request, res: Response) => {
  try {
    const { token, password } = req.body ?? {};

    if (!token || !password) {
      return fail(res, 400, "missing_fields");
    }

    if (String(password).length < 8) {
      return fail(res, 400, "weak_password_8");
    }

    const key = hashToken(String(token));

    const entry = resetTokens.get(key);

    if (!entry || entry.expires < Date.now()) {
      resetTokens.delete(key);

      return fail(res, 400, "invalid_token");
    }

    const user = users.find((u) => u.id === entry.userId);

    if (!user) {
      return fail(res, 400, "invalid_token");
    }

    user.passwordHash = await bcrypt.hash(String(password), 10);

    resetTokens.delete(key);

    return res.json({ ok: true });
  } catch (error) {
    console.error("Reset Password Error:", error);

    return fail(res, 500, "internal_server_error");
  }
});

// ==========================================
// Protected Account Routes
// Cart, Checkout, Orders, Wishlist, My info, My details
// (JWT is required only on these paths, see routes/account.ts)
// ==========================================

app.use("/api", createAccountRouter(users));

// ==========================================
// Health Check
// ==========================================

app.get("/api/health", (_req: Request, res: Response) => {
  return res.json({
    status: "ok",
    message: "Euphoria server is running",
    images: "handled-by-frontend",
  });
});

// ==========================================
// 404 Handler
// ==========================================

app.use((req: Request, res: Response) => {
  return res.status(404).json({
    code: "route_not_found",
    path: req.originalUrl,
  });
});

// ==========================================
// Global Error Handler
// ==========================================

app.use((error: Error, _req: Request, res: Response, next: NextFunction) => {
  console.error("Server Error:", error);

  if (res.headersSent) {
    return next(error);
  }

  return res.status(500).json({
    code: "internal_server_error",
  });
});

// ==========================================
// Start Server
// ==========================================

app.listen(PORT, "0.0.0.0", () => {
  console.log("------------------------------------");
  console.log(" Euphoria Server Started");
  console.log(` Local: http://localhost:${PORT}`);
  console.log(` Health: http://localhost:${PORT}/api/health`);
  console.log(" Images: Handled by React + Vite");
  console.log("------------------------------------");
});

export default app;
