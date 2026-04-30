import { View, Text } from "react-native"
import { Slot } from "expo-router"

export default function Layout() {
  return (
    <View style={{ flex: 1 }}>
      {/* HEADER */}
      <View style={{ padding: 15, backgroundColor: "#ccc" }}>
        <Text style={{ fontSize: 20 }}>My App</Text>
      </View>

      {/* PAGES */}
      <View style={{ flex: 1 }}>
        <Slot />
      </View>
    </View>
  )
}
