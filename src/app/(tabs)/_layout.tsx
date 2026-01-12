import { IconSymbol } from "@/app-example/components/ui/icon-symbol";
import { Tabs } from "expo-router";

const options = {
	headerShown: false,
};

const RootTabs = () => {
	return (
		<Tabs>
			<Tabs.Screen
				name="(HomeTab)"
				options={{
					...options,
					tabBarLabel: "Home",
					tabBarIcon: ({ color }) => (
						<IconSymbol size={28} name="house.fill" color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="(OrdersTab)"
				options={{
					...options,
					tabBarLabel: "Orders",
					tabBarIcon: ({ color }) => (
						<IconSymbol size={28} name="paperplane.fill" color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="(sliderScreens)"
				options={{
					...options,
					tabBarItemStyle: { display: "none" },
					tabBarLabel: "Profile",
					tabBarIcon: ({ color }) => (
						<IconSymbol size={28} name="paperplane.fill" color={color} />
					),
				}}
			/>
		</Tabs>
	);
};

export default RootTabs;
