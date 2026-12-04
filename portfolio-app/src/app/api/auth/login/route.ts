import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { setAdminSession, verifyPassword, hashPassword, isLegacyHash } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

// The old built-in default password. It was shown publicly, so it is never accepted,
// even if it is still stored in the database. Set a real one with `npm run seed`
// (ADMIN_EMAIL / ADMIN_PASSWORD env vars).
const BLOCKED_PASSWORDS = new Set(["admin123"]);

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous-ip";
    if (!checkRateLimit(`login:${ip}`, 5, 15 * 60 * 1000).success) {
      return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
    }

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    if (BLOCKED_PASSWORDS.has(password)) {
      return NextResponse.json(
        { error: "This default password is disabled. Set a new admin password with the seed script." },
        { status: 401 }
      );
    }

    const cleanEmail = String(email).toLowerCase().trim();
    const user = await prisma.user.findUnique({ where: { email: cleanEmail } });

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    // Upgrade old SHA-256 hashes to scrypt on successful login.
    if (isLegacyHash(user.passwordHash)) {
      try {
        await prisma.user.update({
          where: { id: user.id },
          data: { passwordHash: await hashPassword(password) },
        });
      } catch (e) {
        console.warn("Could not upgrade password hash:", e);
      }
    }

    await setAdminSession({ id: user.id, email: user.email, name: user.name, role: user.role });

    return NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Login failed. Please try again." }, { status: 500 });
  }
}
