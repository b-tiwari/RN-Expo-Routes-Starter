import { Ionicons } from "@expo/vector-icons";
import type { DrawerNavigationOptions } from "@react-navigation/drawer";
import Drawer from "expo-router/drawer";
import { AppDrawer } from "../components";

const screenOptions: DrawerNavigationOptions = {
	headerShown: false,
	drawerItemStyle: { display: "none" }, // Hide from drawer menu
};

const AppRootNavigation = () => {
	return (
		<Drawer
			drawerContent={AppDrawer}
			screenOptions={{
				drawerType: "slide",
				headerShown: true, // Your tabs will handle their own headers
				drawerStyle: {
					backgroundColor: "#fff",
					width: 280,
				},
				drawerPosition: "right",
				drawerActiveTintColor: "#007AFF",
				swipeEnabled: false, // Only open via header button
			}}
		>
			<Drawer.Screen name="index" options={screenOptions} />
			<Drawer.Screen name="(tabs)" options={screenOptions} />

			{/* <!-- Drawer screens --> */}
			<Drawer.Screen
				name="(sliderItems)/index"
				options={{
					...screenOptions,
					drawerLabel: "User Account",
					drawerIcon: ({ color, size }) => (
						<Ionicons name="person-outline" color={color} size={size} />
					),
				}}
			/>
		</Drawer>
	);
};

export default AppRootNavigation;
