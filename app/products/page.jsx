import { notFound } from "next/navigation";

export default async function Products() {
    const data = await fetch("https://fakestoreapi.com/products", { method: "GET", headers: { "Content-Type": "application/json" }, cache: "no-store" });
    const products = await data.json();

    if(!products) return notFound();

    return (
        <h2>Products</h2>
    )
}