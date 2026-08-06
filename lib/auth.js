import GoogleProvider from "next-auth/providers/google";

// Parse the ALLOWED_EMAILS env var into exact emails and allowed domains.
// Example value: "admin@myschool.ac.ke,@myschool.ac.ke"
function getAllowList() {
  const raw = process.env.ALLOWED_EMAILS || "";
  const entries = raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  return {
    emails: entries.filter((e) => !e.startsWith("@")),
    domains: entries.filter((e) => e.startsWith("@")),
  };
}

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/",
    error: "/",
  },
  callbacks: {
    async signIn({ profile }) {
      const { emails, domains } = getAllowList();

      // No allow-list configured -> any Google account can sign in.
      if (emails.length === 0 && domains.length === 0) return true;

      const email = (profile?.email || "").toLowerCase();
      if (!email) return false;

      if (emails.includes(email)) return true;
      if (domains.some((domain) => email.endsWith(domain))) return true;

      // Returning false here sends the user back to /?error=AccessDenied
      return false;
    },
    async session({ session }) {
      return session;
    },
  },
};
