// import React from "react";
// import { useState ,useEffect } from "react";


// // function State(){
// //    let total=parseInt(prompt("enter the total :"));
// //    let pass = parseInt(prompt("enter the total pass: "));
// //    let fail = parseInt(prompt("enter the  total fail:"));
// //    let passpeg=(pass/total)*100;
// //    let failpeg=(fail/total)*100;
    
  
// //    return(
// //     <>
// //    <h1>{passpeg}</h1> 
// //    <br></br>
// //    <h1>{failpeg}</h1> 
// //     </>
// //    )




//     const[count,setCount]=useState(0);
//     useEffect(()=>{
//         console.log(`Count changed for ${count}`);
//     },[count]);
//         function alertb(){
//             setCount(count+1);
//             alert(`${count}`);
//         }
//     //use state mean storing the data in temp and it is called as state

//     function State(){
//     const[count,setCount]=useState(9);
//     function clickable(){
//         setCount(count*2);
//     }
   

//          useEffect(()=>{
//            console.log("Runs ")
//         },[clickable]); const timer = setTimeout(()=>{
//             console.log("this is setTimeout");
//         },5000)
//         console.log("hello");
//         function timeoutFun(){
//             clearTimeout(timer);
//         }
 
//     return(
//         <>
//         <h1>
//            {count} 
//            <button onClick={clickable}>mul</button>
//            <button onClick={alertb}>con</button> 
//          </h1>
//         </>
//     )
// }
// export default State;



//        // useEffect(()=>{
//         //     return()=>{
// //syntax
//         //     };
//         // },[dependencies]);