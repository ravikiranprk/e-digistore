"use client";

import { useSession, signOut } from "next-auth/react";

export default function SignedInUser() {
  const { data: session } = useSession();

  return (
    <section className="items-center gap-2 hidden md:flex mr-3">
        <p className="font-bold text-transparent bg-clip-text bg-gradient-to-b from-cyan-400 via-cyan-500 to-cyan-900">
            {session?.user?.name}
        </p>
        <button onClick={async () => await signOut({
          redirect: true,
          callbackUrl: "/"
        }) }>Signout</button>
    </section>
  );
}
