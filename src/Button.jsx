import React,{useState} from 'react';
import { useNavigate } from "react-router-dom";
function Button(){
    const[input,setInput]=useState("");
    const[result,setResult]=useState("");
    const navigate = useNavigate();
    //for  storing number
    const calculation=(value)=>{
        if(input==0){
            setInput(value);
        }
        else{
        setInput(input+value);}
    }
    //for AC button
    const clearScreen=()=>{
        setInput("");
    }
    //foe equal button
    const equal=()=>{
        try{

        const ans=eval(input);
        setInput( ans.toString());
    }
    catch{
        setInput("Error");
    }};
    //for cross function
    const deleteLast=()=>{
        setInput(input.slice(0,-1));
    }
    //speech recognition
    const startListening=()=>{
        const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
        const recognition=new SpeechRecognition();
        recognition.start();
        recognition.onresult=(event)=>{
            console.log(event.result[0][0].transcript);
        }
    }

    
    return(<>
    
    <div className="calculator">
        <button
  className="back-btn"
  onClick={() => navigate("/")}
>
  ← Home
</button>
        <div className="displayScreen">
        <input type="text" value={input}readOnly/>
        
    </div>
        <div className="buttons">
           <button className="operator" onClick={()=>clearScreen("")}>AC</button>
            <button  className="operator"onClick={deleteLast}>&times;</button>
           <button className="operator"  onClick={()=>calculation("%")}>%</button>
          
           <button  className="operator"onClick={()=>calculation("/")} >/</button>
            <button onClick={()=>calculation("1")}>1</button>
            <button  onClick={()=>calculation("2")}>2</button>
            <button  onClick={()=>calculation("3")}>3</button>
            <button className="operator" onClick={()=>calculation("*")}>*</button>
            <button  onClick={()=>calculation("4")}>4</button>
            <button  onClick={()=>calculation("5")}>5</button>
            <button  onClick={()=>calculation("6")}>6</button>
            <button  className="operator" onClick={()=>calculation("-")}>-</button>
             <button  onClick={()=>calculation("7")}>7</button>
             <button  onClick={()=>calculation("8")}>8</button>
             <button  onClick={()=>calculation("9")}>9</button>
             <button  className="operator" onClick={()=>calculation("+")}>+</button>
            <button  onClick={()=>calculation("00")}>00</button>
             <button  onClick={()=>calculation("0")}>0</button>
            <button  onClick={()=>calculation(".")}>.</button>
            <button className="operator" onClick={equal}>=</button>
                       
    </div>
   
    </div>
    </>)
}
export default Button;