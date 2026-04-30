"use client"

import { useRouter } from "expo-router"

export default function ProfilePage() {
  const router = useRouter()

  return (
    <div>
      <h1>Profile Page</h1>

      <button onClick={() => router.push("/")}>Back to Home</button>
    </div>
  )
}
