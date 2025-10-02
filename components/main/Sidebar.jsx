import Link from "next/link";

export default function Sidebar() {
    return (
        <>
            <aside className="min-w-44 hidden md:block bg-cyan-950 text-white p-4 min-h-screen">
                <ul className="flex flex-col gap-3">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/products/electronics/mobiles">Mobiles</Link></li>
                    <li><Link href="/products/electronics/laptops">Laptops & PCs</Link></li>
                    <li><Link href="/products/home-accessories">Home Accessories</Link></li>
                    <li><Link href="/products/stationary">Books & Stationary</Link></li>
                    <li><Link href="/products/fashion/womens-fashion">Women's Fashion</Link></li>
                    <li><Link href="/products/fashion/mens-fashion">Men's Fashion</Link></li>
                    <li><Link href="/products/fashion/kidswear">Kidswear</Link></li>
                    <li><Link href="/products/groceries">Groceries</Link></li>
                    <li><Link href="/products/footwear">Footwear</Link></li>
                </ul>
            </aside>
            
            <aside className="min-w-44 md:hidden bg-cyan-950 text-white p-4 min-h-screen">
                
                <ul className="flex flex-col gap-3">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/products/electronics/mobiles">Mobiles</Link></li>
                    <li><Link href="/products/electronics/laptops">Laptops & PCs</Link></li>
                    <li><Link href="/products/home-accessories">Home Accessories</Link></li>
                    <li><Link href="/products/stationary">Books & Stationary</Link></li>
                    <li><Link href="/products/fashion/womens-fashion">Women's Fashion</Link></li>
                    <li><Link href="/products/fashion/mens-fashion">Men's Fashion</Link></li>
                    <li><Link href="/products/fashion/kidswear">Kidswear</Link></li>
                    <li><Link href="/products/groceries">Groceries</Link></li>
                    <li><Link href="/products/footwear">Footwear</Link></li>
                </ul>
            </aside>
        </>
    )
}