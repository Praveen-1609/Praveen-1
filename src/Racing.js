import React from "react";
function nest(){
    return function nested(){
        console.log("this is nested function");
    };
}
let inner = nest();
inner();

function IRONMAN(i){
   function spiderman(m){
        return i + m ;
        }
    spiderman();
}
IRONMAN(10,7)



// -------------------------------------------------------------------
// var b=10;
// function marvel(hp,ironman,thor,loki,natasha){
//     console.log("hello"+hp);
//     console.log(thor,loki,natasha);
//     ironman();
    
// }

//     function dc(){
//         console.log("studio");
//     }
//     marvel("spiderman",dc,4,5,6);

//     function sum(z,y,x){
//         return console.log(z,y,z);
//     }
//     sum(1,2,3)

//     function share(a,callback){
//      console.log(a);
//      callback();
//     }
// function share2(){ 
//     console.log("this section is share 2")
// }    
// share(3,share2);
    
// ----------------------------------------------------------------------------
// let x=10;
// let y=7;
// let z=x+y;
// if (z>50){
// x=6;
// switch(x){
   
//     case 1:
//         console.log("monday");
//     break;
//       case 2:
//         console.log("tue");
//     break; 
//      case 3:
//         console.log("wed");
//     break;
//       case 4:
//         console.log("thus");
//     break; 
//      case 5:
//         console.log("fri");
//     break;
//       case 6:
//         console.log("sat");
//     break;
//       case 7:
//         console.log("sun");
//     break;
//      default:console.log("eror");
// }
// }
const Racing=()=>{

}
export default Racing;