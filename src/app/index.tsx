import { Redirect } from "expo-router";

const RootIndex = () => {
	// Perform any 'before-app-loads' kind of checks and tasks here
	// e.g.
	// 1. check app version and show a alter to allow user to go
	//      to store app and update
	// 2. Save/Collect Device Info, Pushnotification FCM Device Token
	// ....

	// Finally - Check is User Session exists already
	//            - Yes = Redirect to (UserScreens) group
	//            - No = Redirect user to (NoUserLogged) group -> SignIn or any general Home Screen
	return <Redirect href="/(tabs)/(HomeTab)/ProductsList/ProductsList" />;
};

export default RootIndex;
