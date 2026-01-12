import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import type { NativeStackHeaderProps } from "@react-navigation/native-stack";
import { Text, TouchableOpacity, View } from "react-native";
import { Col, Grid, Row } from "react-native-easy-grid";
import styles from "./styles";

const AppHeader = (props: NativeStackHeaderProps) => {
	const {
		back,
		options: { title },
	} = props;

	// styles
	const { headerContainer, headerRow, centerHeaderBox, titleTxt } = styles;

	// navigation
	const navigation = useNavigation();

	const openDrawer = () => {
		// router.push("/(drawer)/DrawerItems/DrawerItems");
		navigation.dispatch(DrawerActions.openDrawer());
	};

	// Go back
	const goBack = () => {
		navigation.goBack();
	};

	return (
		<View style={headerContainer}>
			<Grid>
				<Row style={headerRow}>
					<Col size={1} style={centerHeaderBox}>
						{back && (
							<TouchableOpacity onPress={goBack}>
								<Ionicons name="arrow-back" size={34} color="#444" />
							</TouchableOpacity>
						)}
					</Col>

					<Col size={3} style={centerHeaderBox}>
						<Text style={titleTxt}>{title}</Text>
					</Col>

					<Col size={1} style={centerHeaderBox}>
						<TouchableOpacity onPress={openDrawer}>
							<Ionicons name="person-circle-outline" size={38} color="#444" />
						</TouchableOpacity>
					</Col>
				</Row>
			</Grid>
		</View>
	);
};

export default AppHeader;
