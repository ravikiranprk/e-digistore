import { lazy } from "react"

const Hero = lazy(() => import("./Hero/Hero"));

export default function HomePage() {
    return (
        <Hero />
    )
}