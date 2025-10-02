"use client";

import { SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Search() {
    const [searchTerm, setSearchTerm] = useState("");
    const router = useRouter();

    const handleSearch = async (e) => {
        e.preventDefault();
        

        router.push(`?search=${searchTerm}`);
    }

    return (
        <section className="w-[280px] md:w-[320px] lg:w-[500px] xl:w-[700px]">
            <form onSubmit={handleSearch} className="flex items-center justify-between gap-1">
                <input 
                    type="text" 
                    id="search" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search mobiles, books, groceries..."
                    className="w-full"
                />
                <button 
                    type="submit"
                    className="cursor-pointer max-w-fit px-2"
                >
                    <SearchIcon />
                </button>
            </form>
        </section>
    )
}