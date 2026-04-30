"use client"

import { useRouter } from "expo-router"

export default function HomePage() {
  const router = useRouter()

  return (
    <div>
      <h1>Homepage</h1>

      <button onClick={() => router.push("/profile/page")}>
        Go to Profile
      </button>

      <button onClick={() => router.push("/about/page")}>Go to About</button>
    </div>
  )
}
