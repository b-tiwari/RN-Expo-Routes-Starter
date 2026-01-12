import { routeOptions } from "@/src/constants";
import { Stack } from "expo-router";

const RootTabs = () => {
	return (
		<Stack>
			<Stack.Screen
				name="UserOrders/UserOrders"
				options={{ ...routeOptions, title: "User Orders" }}
			/>
		</Stack>
	);
};

export default RootTabs;
