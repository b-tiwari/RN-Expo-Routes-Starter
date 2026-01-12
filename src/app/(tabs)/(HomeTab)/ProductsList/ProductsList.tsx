import { Link } from "expo-router";
import { Text, View } from "react-native";

const ProductList = () => {
	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<Text>Products List</Text>

			{[1, 2, 3].map((n) => (
				<Link
					key={n}
					href={{
						pathname: "/ProductDetails/ProductDetails",
						params: { prodId: n },
					}}
				>
					<Text style={{ color: "blue", textDecorationLine: "underline" }}>
						{`Prod -${n}`}
					</Text>
				</Link>
			))}

			{/* <Slot /> */}
		</View>
	);
};

export default ProductList;
