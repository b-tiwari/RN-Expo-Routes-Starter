import { StyleSheet } from "react-native";

const cmnDebugStyl = (clr: string = "red") => ({
	borderWidth: 5,
	borderColor: clr,
});

const styles = StyleSheet.create({
	headerContainer: {
		height: 80,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#aaaaaa",
		paddingTop: 18,
	},
	headerRow: { height: 80, width: "100%" },
	centerHeaderBox: {
		// ...cmnDebugStyl("blue"),
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
	},
	titleTxt: {
		fontSize: 20,
		fontWeight: "bold",
	},
});

export default styles;
