import { StyleSheet } from "react-native";

// const cmnDebugStyl = (clr: string = "red") => ({
// 	borderWidth: 5,
// 	borderColor: clr,
// });

const styles = StyleSheet.create({
	footerContainer: {
		height: 80,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#aaaaaa",
		paddingBottom: 20,
		marginBottom: 50,
	},
	footerRow: { height: 80, width: "100%" },
	centerfooterBox: {
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-start",
	},
	titleTxt: {
		fontSize: 20,
		fontWeight: "bold",
	},
});

export default styles;
