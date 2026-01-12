import { routeOptions } from "@/src/constants";
import { Stack } from "expo-router";

const RootTabs = () => {
	return (
		<Stack>
			<Stack.Screen
				name="UserAccount/UserAccount"
				options={{ ...routeOptions, title: "User Account" }}
			/>
			<Stack.Screen
				name="UserPrefs/UserPrefs"
				options={{ ...routeOptions, title: "User Preferences" }}
			/>
		</Stack>
	);
};

export default RootTabs;
