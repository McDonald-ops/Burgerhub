import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare, hash } from "bcryptjs";
import { mockUsers } from "./data";

export async function hashPassword(plain) {
  const saltRounds = 10;
  return await hash(plain, saltRounds);
}

export async function verifyPassword(plain, hashed) {
  return await compare(plain, hashed);
}

export const { handlers: nextAuthHandlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        try {
          const { email, password } = credentials || {};
          if (!email || !password) return null;
          const user = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
          if (!user) return null;
          const isValid = await verifyPassword(password, user.password);
          if (!isValid) return null;
          return { id: user.id, name: user.name, email: user.email };
        } catch (err) {
          console.error("Authorize error:", err);
          return null;
        }
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/signin",
  },
  cookies: {
    sessionToken: {
      name: `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.name = user.name;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user = { name: token.name, email: token.email };
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || "burgerhub_dev_secret_123",
});

export async function getServerSessionWrapper() {
  return await auth();
}