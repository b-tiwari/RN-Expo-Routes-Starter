import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppRootNavigation from "../AppNavigation/appRootNavigation";

// Use RootLayout to lay out a kind of shell for the app
//
export default function RootLoyout() {
	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<SafeAreaProvider style={{ flex: 1 }}>
				<StatusBar style="auto" />
				{/* 
					Specify Header via <Stack.screen> or 
					<Tabs.screen>'s options prop: header - this allows
					to speficy a custom header <AppHeader/> 
				*/}
				<AppRootNavigation />
				{/* 
					// You can have a Footer for the whole app here
					<AppFooter options={{ title: "App Footer" }} /> 
					// but its good to use <Tabs> to have tabs shown 
					// as footer instead of using a custom footer
				*/}
			</SafeAreaProvider>
		</GestureHandlerRootView>
	);
}
