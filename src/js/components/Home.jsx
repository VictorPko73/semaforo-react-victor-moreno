import React from "react";
import Semaforo from "./semaforo";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";


//create your first component
const Home = () => {
	return (
		<div className="container">
			<div className="col-sm-12 d-flex mt-5 justify-content-center">
				<Semaforo/>
			</div>
            

			
		</div>
	);
};

export default Home;