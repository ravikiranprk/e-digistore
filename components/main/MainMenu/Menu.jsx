"use client";

import { useSession } from "next-auth/react";

import Logo from "./Logo";
import Search from "./Search";
import SignInAndOut from "./SignInAndUp";
import SignedInUser from "./SignedInUser";

export default function Menu() {
    const { data: session } = useSession();

    return (
        <menu className="flex items-center justify-between px-4 py-2 shadow-lg border-b border-b-gray-200">
            <div>
                <Logo />
            </div>
            <div className="flex items-center gap-2">
                <section className="flex items-center justify-between gap-3 border border-gray-500">
                    <Search />
                </section>
                <section>
                    {session ?
                        <SignedInUser /> 
                        : 
                        <SignInAndOut />
                    }
                </section>
            </div>
        </menu>
    )
}