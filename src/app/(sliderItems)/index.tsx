import { Redirect, useLocalSearchParams } from "expo-router";

const SliderRouteIndex = () => {
	let { toOption } = useLocalSearchParams();
	if (Array.isArray(toOption)) {
		toOption = toOption[0];
	}

	let toPage: string | null = null;
	switch (toOption.toLowerCase()) {
		case "useraccount": {
			toPage = "UserAccount/UserAccount";
			break;
		}
		case "userprefs":
		case "userpreferences": {
			toPage = "UserPrefs/UserPrefs";
			break;
		}
		default: {
			break;
		}
	}

	if (toPage !== "") {
		return <Redirect href={`/(tabs)/(sliderScreens)/${toPage}` as never} />;
	}
};

export default SliderRouteIndex;
