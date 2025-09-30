import React, { useState } from "react";



function DisplayContainer (){ 

const [display, setDisplay] = useState("");  
const [result, setResult] = useState("");  
const [isResultShown, setIsresultShown] = useState(false); 


const handleValue = (val) => {
  if (isResultShown) {

    setDisplay(val);
    setIsresultShown(false);
  } else {
    setDisplay((prev) => prev + val);
  }
};
  
  
const deletchar = () => { 

  setDisplay( (pre) => { 
    if(pre.length === '0'){ 
      return "Error"
    }else{ 
      setDisplay(display.slice(0, -1))
    }
  })
}

const  deleteall = () => { 
  setDisplay('');
}

  const calculate = () => {
    try {
      const res = eval(display); // ⚠️ use a proper parser later, not eval
      setResult(res);
      setDisplay(String(res));
      setIsresultShown(true);
    } catch {
      setDisplay("Error");
    }
  };


  return ( 

    <div className="container"> 
      <div className="Calculator">
        <div className="display-input">
            <input type="text" value={display}/>
        </div>
        <div className="form-control">
            <button value="%" onClick={() => handleValue("%")}>%</button>
            <button value="CE" onClick={deleteall}>CE</button>
            <button value="DEL" onClick={deletchar}>DEL</button>
            <button value="/" onClick={() => handleValue("/")}>/</button>
        </div>
        <div className="form-control">
            <button value="7" onClick={() => handleValue("7")}>7</button>
            <button value="8" onClick={() => handleValue("8")}>8</button>
            <button value="9" onClick={() => handleValue("9")}>9</button>
            <button value="*" onClick={() => handleValue("*")}>*</button>
        </div>
        <div className="form-control">
            <button value="4" onClick={() => handleValue("4")}>4</button>
            <button value="5" onClick={() => handleValue("5")}>5</button>
            <button value="6" onClick={() => handleValue("6")}>6</button>
            <button value="-" onClick={() => handleValue("-")}>-</button>
        </div>
        <div className="form-control">
            <button value="1" onClick={() => handleValue("1")}>1</button>
            <button value="2" onClick={() => handleValue("2")}>2</button>
            <button value="3" onClick={() => handleValue("3")}>3</button>
            <button value="+" onClick={() => handleValue("+")}>+</button>
        </div>
        <div className="form-control">
            <button value="00" onClick={() => handleValue("00")}>00</button>
            <button value="0" onClick={() => handleValue("0")}>0</button>
            <button value="." onClick={() => handleValue(".")}>.</button>
            <button value="=" onClick={calculate}>=</button>
        </div>
      </div>
    </div>

  )

}

export default DisplayContainer;