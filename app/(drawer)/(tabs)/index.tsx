import { View, Text } from 'react-native'
import { Link } from 'expo-router'
import { FontAwesome } from '@expo/vector-icons'

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Главная</Text>
      <Link href="/feed">лентa</Link>
    </View>
  )
}