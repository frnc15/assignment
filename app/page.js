import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import SignInButton from "@/components/SignInButton";

export default async function HomePage({ searchParams }) {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/materials");
  }

  const error = searchParams?.error;

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-eyebrow">Revision Library</div>
        <h1>Sign in to continue</h1>
        <p>
          Access assignment and revision materials with your Google account.
        </p>
        <SignInButton />
        {error === "AccessDenied" && (
          <div className="error-note">
            This Google account isn&apos;t authorized to access this site.
            Contact the site administrator if you believe this is a mistake.
          </div>
        )}
        {error && error !== "AccessDenied" && (
          <div className="error-note">
            Something went wrong signing you in. Please try again.
          </div>
        )}
      </div>
    </div>
  );
}
