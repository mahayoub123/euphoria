import bcrypt from "bcryptjs";
import cors from "cors";
import express, { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { createHash, randomBytes, randomUUID } from "crypto";

const PORT = Number(process.env.PORT) || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "change-me-in-production";

interface StoredUser {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  newsletter?: boolean;
}
// TODO: استبدلها بقاعدة بيانات (MongoDB / PostgreSQL) / replace with a real database
const users: StoredUser[] = [];
// رموز إعادة التعيين: نخزّن الـ hash فقط، وتنتهي صلاحيتها بعد ساعة
// TODO: انقلها إلى قاعدة البيانات لاحقاً
const resetTokens = new Map<string, { userId: string; expires: number }>();
const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");
const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

const publicUser = ({ id, username, email }: StoredUser) => ({
  id,
  username,
  email,
});
const sign = (u: StoredUser) =>
  jwt.sign({ sub: u.id }, JWT_SECRET, { expiresIn: "7d" });
// The server returns error CODES; the client translates them (EN/DE).
const fail = (res: Response, status: number, code: string) =>
  res.status(status).json({ code });

app.post("/api/auth/register", async (req: Request, res: Response) => {
  const { username, email, password } = req.body ?? {};
  if (!username || !email || !password) return fail(res, 400, "missing_fields");
  if (String(password).length < 6) return fail(res, 400, "weak_password");

  const exists = users.some(
    (u) =>
      u.username.toLowerCase() === String(username).toLowerCase() ||
      u.email.toLowerCase() === String(email).toLowerCase(),
  );
  if (exists) return fail(res, 409, "user_exists");

  const user: StoredUser = {
    id: randomUUID(),
    username,
    email,
    passwordHash: await bcrypt.hash(String(password), 10),
  };
  users.push(user);
  res.status(201).json({ token: sign(user), user: publicUser(user) });
});

app.post("/api/auth/register", async (req: Request, res: Response) => {
  const { username, email, password, newsletter } = req.body ?? {};
  if (!email || !password) return fail(res, 400, "missing_fields");
  if (!/^\S+@\S+\.\S+$/.test(String(email)))
    return fail(res, 400, "invalid_email");
  if (String(password).length < 6) return fail(res, 400, "weak_password");

  const mail = String(email).trim().toLowerCase();
  const name = String(username ?? "").trim() || mail.split("@")[0];

  const exists = users.some(
    (u) =>
      u.email.toLowerCase() === mail ||
      (username && u.username.toLowerCase() === name.toLowerCase()),
  );
  if (exists) return fail(res, 409, "user_exists");

  const user: StoredUser = {
    id: randomUUID(),
    username: name,
    email: mail,
    passwordHash: await bcrypt.hash(String(password), 10),
    newsletter: Boolean(newsletter),
  };
  users.push(user);
  res.status(201).json({ token: sign(user), user: publicUser(user) });
});
app.get("/api/health", (_req, res) => res.json({ ok: true }));
// يولّد رابط إعادة التعيين (حالياً يُطبع في الـ console بدل إرساله بالبريد)
app.post("/api/auth/forgot-password", (req: Request, res: Response) => {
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
    // TODO: أرسل هذا الرابط بالبريد (مثلاً بـ nodemailer)
    console.log(
      `Reset link: http://localhost:5173/reset-password?token=${token}`,
    );
  }
  res.json({ ok: true }); // نفس الرد سواء وُجد الإيميل أو لا
});

app.post("/api/auth/reset-password", async (req: Request, res: Response) => {
  const { token, password } = req.body ?? {};
  if (!token || !password) return fail(res, 400, "missing_fields");
  if (String(password).length < 8) return fail(res, 400, "weak_password_8");

  const key = hashToken(String(token));
  const entry = resetTokens.get(key);
  if (!entry || entry.expires < Date.now())
    return fail(res, 400, "invalid_token");

  const user = users.find((u) => u.id === entry.userId);
  if (!user) return fail(res, 400, "invalid_token");

  user.passwordHash = await bcrypt.hash(String(password), 10);
  resetTokens.delete(key); // الرمز يعمل مرة واحدة فقط
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
