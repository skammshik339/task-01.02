import { TouchableOpacity, View, Text } from 'react-native'
import { Tabs } from 'expo-router'
import { StyleSheet } from 'react-native'

export default function CustomTabBar({ state, descriptors, navigation }: any) {
	return (
		<View style={styles.tabBar}>
			{state.routes.map((route: any, index: number) => {
				const { options } = descriptors[route.key]
				const label = options.tabBarLabel || options.title || route.name
				const isFocused = state.index === index

				const onPress = () => {
					const event = navigation.emit({
						type: 'tabPress',
						target: route.key,
						canPreventDefault: true
					})

					if (!isFocused && !event.defaultPrevented) {
						navigation.navigate(route.name)
					}
				}

				return (
					<TouchableOpacity
						key={route.key}
						accessibilityRole='button'
						accessibilityState={isFocused ? { selected: true } : {}}
						onPress={onPress}
						style={[styles.tabItem, isFocused && styles.activeTab]}
					>
						{options.tabBarIcon?.({
							color: isFocused ? '#6366f1' : '#8e8e8e',
							size: 24,
							focused: isFocused
						})}
						<Text style={[styles.label, isFocused && styles.activeLabel]}>
							{label}
						</Text>
					</TouchableOpacity>
				)
			})}
		</View>
	)
}

const styles = StyleSheet.create({
	tabBar: {
		flexDirection: 'row',
		backgroundColor: '#fff',
		borderTopWidth: 2,
		borderTopColor: 'blue',
		height: 100,
		alignItems: 'center',
		justifyContent: 'center',
		paddingTop: 10,
        paddingBottom: 10
	},
	tabItem: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center'
	},
	activeTab: {},
	label: {
		fontSize: 20,
		color: '#8e8e8e',
		marginTop: 4
	},
	activeLabel: {
		color: 'blue',
		fontWeight: 600
	}
})