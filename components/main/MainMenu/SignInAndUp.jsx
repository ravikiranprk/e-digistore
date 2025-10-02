import Link from "next/link"

export default function SignInAndUp() {
    return (
        <section 
            className="items-center gap-2 hidden md:flex mr-3"
        >
            <Link 
                className="px-3 py-1 bg-cyan-800 text-white rounded-sm" 
                href="/signin"
            >
                Signin
            </Link>
            <Link 
                className="px-3 py-1 bg-orange-800 text-white rounded-sm" 
                href="/signup"
            >
                Signup
            </Link>
        </section>
    )
}