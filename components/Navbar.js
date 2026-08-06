import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import SignOutButton from "./SignOutButton";

export default async function Navbar() {
  const session = await getServerSession(authOptions);

  return (
    <div className="topbar">
      <div className="topbar-inner">
        <Link href="/materials" className="brand">
          <span className="brand-mark">Revision Library</span>
          <span className="brand-tag">Study Materials</span>
        </Link>

        {session?.user && (
          <div className="user-chip">
            {session.user.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={session.user.image}
                alt={session.user.name || "User avatar"}
                className="avatar"
              />
            )}
            <span>{session.user.name || session.user.email}</span>
            <SignOutButton />
          </div>
        )}
      </div>
    </div>
  );
}
