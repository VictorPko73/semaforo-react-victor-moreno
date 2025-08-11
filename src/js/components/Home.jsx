import React from "react";
import Semaforo from "./semaforo";




//create your first component
const Home = () => {
	return (
		<div className="container container-fluid">
			<div className="col-sm-10  mx-auto justify-content-center">
				
				<Semaforo/>
			</div>
            

			
		</div>
	);
};

export default Home;