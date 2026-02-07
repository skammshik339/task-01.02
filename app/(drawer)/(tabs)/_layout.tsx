import { Tabs } from 'expo-router'
import AntDesign from '@expo/vector-icons/AntDesign'
import CustomTabBar from '@/components/CustomTabBar'

export default function RootLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false
			}}
			tabBar={props => <CustomTabBar {...props} />}
		>
			<Tabs.Screen
				name='index'
				options={{
					title: 'App',
					tabBarIcon: ({ color, size }) => (
						<AntDesign name='home' size={size} color={color} />
					)
				}}
			/>
			<Tabs.Screen
				name='feed'
				options={{
					title: 'Feed',
					tabBarIcon: ({ color, size }) => (
						<AntDesign name='ordered-list' size={size} color={color} />
					)
				}}
			/>
		</Tabs>
	)
}