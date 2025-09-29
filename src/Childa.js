import React from "react";
import Childb from "./Childb";
import UseCounter from "./UseCounter";



function Childa(){
    const{count , increment,decrement,reset,trim}=UseCounter()
  

return(
    <>
    <center>
    <h1>{count}</h1>
    <button onClick={reset}>reset</button><br></br>
    <button onClick={increment}>increment</button>
    <button onClick={decrement}>decrement</button>
    <h1>"this page is Childa"</h1>
    {trim("this page is child a")}
    <Childb/>
    </center>

    </>
)

}

export default Childa ;