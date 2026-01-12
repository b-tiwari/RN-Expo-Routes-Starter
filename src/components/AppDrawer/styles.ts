import { StyleSheet } from "react-native";

// const cmnDebugStyl = (clr: string = "red") => ({
// 	borderWidth: 5,
// 	borderColor: clr,
// });

const styles = StyleSheet.create({
	header: {
		backgroundColor: "#007AFF",
		// padding: 20,
		paddingTop: 50, // Account for status bar
	},
	headerTitle: {
		color: "#fff",
		fontSize: 20,
		fontWeight: "bold",
	},
	headerSubtitle: {
		color: "#fff",
		fontSize: 14,
		opacity: 0.8,
	},
});

export default styles;
