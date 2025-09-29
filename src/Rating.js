import React from "react";

const Rating =()=>{

    let v=prompt();
    console.log(typeof(v));
    let va=prompt();
    console.log(typeof(va));
    let val=v+va;
    console.log(val);
    }
    
    // let v=[1,2,3,4,5,6,7];
    // let va=v.reduce((acc,cur)=>acc>cur ? acc:cur);
    // console.log(va);
//     console.log("hello");
//     setTimeout( ()=>{
//         console.log("hello with delay");
//     },5000)
//     console.log("end");



// let val=[1,2,3,4,5,6,7,8,9]
// let ans=val.map(X=>X%2)
// console.log(ans);

// for(let i=0;i<val.length;i++){
//     if(ans[i]===0)
//         console.log(val[i]+"EVEN")
//     else if(ans[i]===1)
//         console.log(val[i]+"ODD")
// }

// let values=[1,2,3,4,5,6,7,8,9]
// let ans=values.filter(X=>X%2==0)
// console.log(ans);


// let valred=[5,6]
// let redval=valred.reduce((a,b)=>a*b,2)
// console.log(redval);

//5 x 6 =30
//30 x 2= 60

// let val=[1,2,3,4,5,6,7,8]
// let maxval=val.reduce((acc,cur)=>acc>cur?acc:cur)
// console.log("Hello");

// setTimeout(() => {
//     console.log("this is 3 sec slow")
// }, 3000);



// fetch('https://jsonplaceholder.typicode.com/user')

//       .then(response => {
//         if(!response.ok){
//             console.log("404");
//         }
//         return response.json();
//       })
//       .then(data => {console.log(data)}).catch(error=>{console.log("error")})

//}


export default Rating;






   