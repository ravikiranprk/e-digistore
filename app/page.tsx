import { lazy } from "react"

const HomePage = lazy(() => import("@/components/main/HomePage"));

export default function Home() {
  return (
    <main className="border-b border-b-[#3f3e45] pb-8">
      <HomePage />
    </main>
  )
}