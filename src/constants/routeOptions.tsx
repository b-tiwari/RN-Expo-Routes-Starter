import AppHeader from "@/src/components/AppHeader/AppHeader";
import type { NativeStackHeaderProps } from "@react-navigation/native-stack";

const routeOptions = {
	title: "iRNLabs",
	headerBackVisible: true,
	headerBackButtonMenuEnabled: false,
	headerBackTitleVisible: false,
	headerShown: true,
	// header: (props) => <AppHeader {...props} />,
	header: (props: NativeStackHeaderProps) => <AppHeader {...props} />,
};

export default routeOptions;
