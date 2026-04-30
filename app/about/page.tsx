"use client"

import { useRouter } from "expo-router"

export default function AboutPage() {
  const router = useRouter()

  return (
    <div>
      <h1>About Page</h1>

      <button onClick={() => router.push("/")}>Back to Home</button>
    </div>
  )
}
