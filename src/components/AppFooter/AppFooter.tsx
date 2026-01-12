import { Text } from "react-native";
import { Col, Grid, Row } from "react-native-easy-grid";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

const cmnDebugStyl = (clr: string = "red") => ({
	borderWidth: 5,
	borderColor: clr,
});

const Appfooter = (props: { options: Record<string, string> }) => {
	const { title } = props.options;
	const { footerContainer, footerRow, centerfooterBox, titleTxt } = styles;

	return (
		<SafeAreaView style={footerContainer}>
			<Grid>
				<Row style={footerRow}>
					<Col size={1}>
						<Text>Left</Text>
					</Col>

					<Col size={3} style={centerfooterBox}>
						<Text style={titleTxt}>{title}</Text>
					</Col>

					<Col size={1}></Col>
				</Row>
			</Grid>
		</SafeAreaView>
	);
};

export default Appfooter;
