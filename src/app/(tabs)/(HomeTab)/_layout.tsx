import { routeOptions } from "@/src/constants";
import { Stack } from "expo-router";

const RootTabs = () => {
	return (
		<Stack>
			<Stack.Screen
				name="ProductsList/ProductsList"
				options={{ ...routeOptions, title: "Products" }}
			/>
			<Stack.Screen
				name="ProductDetails/ProductDetails"
				options={{ ...routeOptions, title: "Products-Details" }}
			/>
		</Stack>
	);
};

export default RootTabs;
