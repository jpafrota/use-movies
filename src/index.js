import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";


// function Test() {
// 	const [movieRating, setMovieRating] = useState(0);

// 	return (
// 		<div>
// 			<StarRating
// 				color="blue"
// 				maxRating={10}
// 				onSetRating={setMovieRating}
// 			/>
// 			<p>This movie was rated {movieRating} stars!</p>
// 		</div>
// 	);
// }

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
	<React.StrictMode>
		<App />
		{/* <StarRating
			maxRating={5}
			messages={["Terrible", "Bad", "Okay", "Good", "Amazing!"]}
		/>
		<StarRating
			size={24}
			maxRating={5}
			className="tes"
			color="red"
			defaultRating={1}
		/>
		<Test /> */}
	</React.StrictMode>
);
