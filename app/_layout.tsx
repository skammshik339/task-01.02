import { Drawer } from 'expo-router/drawer'
import { Ionicons } from '@expo/vector-icons'
import { useFonts } from 'expo-font'
import { useEffect } from 'react'
import { SplashScreen } from 'expo-router'

SplashScreen.preventAutoHideAsync()

export default function Layout() {
	const [fontsLoaded, fontsError] = useFonts({
		'Metroplex-Shadow': require('@/assets/Metroplex Shadow.ttf')
	})

	useEffect(() => {
		if (fontsLoaded || fontsError) {
			SplashScreen.hideAsync()
			if (fontsLoaded) {
				console.log('Шрифт загружен')
			}
		}
	}, [fontsLoaded, fontsError])

	if (!fontsLoaded && !fontsError) {
		return null
	}

	return (
		<Drawer
			screenOptions={{
				headerShown: false,
				swipeEnabled: true,
				swipeEdgeWidth: 300,
				drawerStyle: {
					width: 300,
					backgroundColor: 'orange'
				},
				drawerLabelStyle: {
					fontSize: 16,
					fontFamily: 'Metroplex-Shadow'
				},
				drawerItemStyle: {
					borderRadius: 0
				}
			}}
		>
			<Drawer.Screen
				name='(drawer)/(tabs)'
				options={{
					drawerLabel: 'app',
					title: 'overview',
					drawerIcon: ({ color, size }) => (
						<Ionicons name='home' size={size} color={color} />
					)
				}}
			/>
		</Drawer>
	)
}