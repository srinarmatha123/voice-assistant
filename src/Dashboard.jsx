import chatwave from "./assets/chatwave.png";
import mic from "./assets/mic.png";
import calcii from "./assets/calcii.png";
import {useNavigate}from "react-router-dom";
function Dashboard(){
    const navigate=useNavigate();

    return(<>
    <div className="dashboard">
        <div className="button-container">
        
        <button onClick={()=>navigate("/button")}>
            <img src={calcii}/>
            </button>

        <button onClick={()=>navigate("/voice")}>

            <img src={mic}/>
            </button>
            </div>
        <h1>VOICE CALCULATOR</h1>
    <img src={chatwave} alt="Wave" className="wave"/>
    
    
    
    </div>
    </>
    );

}
export default Dashboard;