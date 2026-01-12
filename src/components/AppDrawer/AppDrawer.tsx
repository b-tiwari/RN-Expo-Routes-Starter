import { Ionicons } from "@expo/vector-icons";
import {
	type DrawerContentComponentProps,
	DrawerContentScrollView,
	DrawerItem,
} from "@react-navigation/drawer";
import { Text, View } from "react-native";
import styles from "./styles";

export default function CustomDrawerContent(
	props: DrawerContentComponentProps,
) {
	return (
		<DrawerContentScrollView
			{...props}
			contentContainerStyle={{ paddingTop: 0 }}
		>
			{/* Header Section */}
			<View style={styles.header}>
				<Text style={styles.headerTitle}>Menu</Text>
				<Text style={styles.headerSubtitle}>Welcome User</Text>
			</View>

			{/* Drawer Items */}
			<DrawerItem
				label="User Account"
				onPress={() =>
					props.navigation.navigate("(sliderItems)/index", {
						toOption: "UserAccount",
					})
				}
				icon={({ color, size }) => (
					<Ionicons name="person-outline" color={color} size={size} />
				)}
			/>
			<DrawerItem
				label="User Preference"
				onPress={() =>
					props.navigation.navigate("(sliderItems)/index", {
						toOption: "UserPrefs",
					})
				}
				icon={({ color, size }) => (
					<Ionicons name="person-outline" color={color} size={size} />
				)}
			/>
		</DrawerContentScrollView>
	);
}
