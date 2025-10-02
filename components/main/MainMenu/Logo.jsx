import Link from "next/link";

export default function Logo() {
    return (
        <Link href="/" className="flex gap-2 items-center">
            <img src="/next.svg" alt="Logo" className="w-[110px] h-[55px] hidden sm:block" />
            <span className="text-[1.5rem] font-bold">DigiStore</span>
        </Link>
    )
}