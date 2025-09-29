import React, { useEffect, useReducer } from "react";
import { initialState, reducer } from "./Reducer";

function ProductCart(){
    const product =[
        {id:1,name:"Diary milk",price:10},
        {id:2,name:"Ferraro Rocher",price:20},
        {id:3,name:"Kinder joy",price:30},


    ]


    const [state,dispatch]=useReducer(reducer,initialState);
   

    return(
        <>
        {product.map((pro)=>(

            <div key={pro.id}>
                {pro.name}:₹{pro.price}
                <br></br>
                <button onClick={()=>{dispatch({type:"ADD",product:pro})}}>Add to Cart</button>
                <button>Buy now</button>
            </div>
        ))}

        <hr/>

        {state.cart.map((item)=>(
            <li key={item.id}>
                {item.name}-${item.price}
                <button  onClick={()=>{dispatch({type:"REMOVE",id:item.id})}}>Remove</button>
            </li>
        ))}
       
        
        </>



    )
    




}
export default ProductCart ;

// // ProductCart.js

// // import React from "react";

// // export default function ProductCart({ state, dispatch }) {
// //     const products = [
// //         { id: 2, name: "Dairy Milk", price: 10 },
// //         { id: 3, name: "Ferrero Rocher", price: 240 },
// //     ];

// //     return (
// //         <div>
// //             <h2>Products</h2>
// //             {products.map(pro => (
// //                 <div key={pro.id} style={{ marginBottom: 8 }}>
// //                     {pro.name} - ${pro.price}
// //                     <button
// //                         type="button"
// //                         onClick={() => {
// //                             console.log("ADD click", pro);
// //                             dispatch({ type: "ADDTOCART", product: pro });
// //                         }}
// //                         style={{ marginLeft: 8 }}
// //                     >
// //                         ADD
// //                     </button>
// //                 </div>
// //             ))}

// //             <h3>Cart preview</h3>
// //             {state.cart.map(item => (
// //                 <div key={item.id}>
// //                     {item.name} - ${item.price}
// //                     <button onClick={()=>dispatch({type:"REMOVE"})}>REMOVE</button>
// //                 </div>
// //             ))}
// //         </div>
// //     );
// // }
// // Cart.js
// // import React from "react";

// // export default function Cart({ state, dispatch }) {
// //     // quick runtime guard: ensure dispatch exists
// //     if (!dispatch) {
// //         return <div style={{ color: "red" }}>No dispatch passed to Cart — check App props</div>;
// //     }

// //     return (
// //         <div>


// //             <div style={{ marginTop: 12 }}>
// //                 <button
// //                     type="button"                     // important if inside any <form>
// //                     onClick={() => {
// //                         console.log("CLEAR click");
// //                         dispatch({ type: "CLEAR" });
// //                     }}
// //                     style={{ background: "blue", color: "white", padding: "8px 12px", border: "none", borderRadius: 4 }}
// //                 >
// //                     CLEAR
// //                 </button>
// //             </div>
// //         </div>
// //     );
// // }
// // //reducer.js
// // import React, { useReducer } from "react";


// // export const initialState = { cart: [] };

// // // Reducer function
// // export function reducer(state, action) {
// //     switch (action.type) {
// //         case "ADDTOCART":
// //             return { cart: [...state.cart, action.product] }

// //         case "REMOVE":
// //             let index = state.cart.findIndex(item=> item.id === action.id);
// //             const updateCart =[...state.cart]
// //             updateCart.splice(index,1);
// //             return {cart: updateCart};

// //         case "CLEAR":
// //             return { cart: [] };

// //         default:
// //             return state;
// //     }
// // }

// import React, { useState, useEffect, useCallback } from 'react';
// // The entire application is contained within this single file.

// // --- Theme Configuration ---
// const themes = {
//   light: {
//     name: 'Light',
//     bg: 'bg-gray-100',
//     text: 'text-gray-800',
//     cardBg: 'bg-white',
//     cardShadow: 'shadow-xl shadow-gray-200',
//     button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
//     border: 'border-gray-300',
//   },
//   dark: {
//     name: 'Dark',
//     bg: 'bg-gray-900',
//     text: 'text-gray-100',
//     cardBg: 'bg-gray-800',
//     cardShadow: 'shadow-2xl shadow-gray-900',
//     button: 'bg-teal-500 hover:bg-teal-400 text-gray-900 font-semibold',
//     border: 'border-gray-700',
//   },
// };

// /**
//  * ThemeToggle Component
//  * A button to switch between light and dark themes.
//  */
// const ThemeToggle = ({ theme, toggleTheme }) => {
//   const currentTheme = themes[theme];
//   const isDark = theme === 'dark';

//   return (
//     <button
//       onClick={toggleTheme}
//       className={`
//         p-3 rounded-full transition duration-300 ease-in-out
//         ${currentTheme.button} flex items-center justify-center
//         ${isDark ? 'w-36' : 'w-24'}
//       `}
//     >
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         className="h-5 w-5 mr-2"
//         fill="none"
//         viewBox="0 0 24 24"
//         stroke="currentColor"
//       >
//         {isDark ? (
//           // Sun Icon for Dark Theme
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
//           />
//         ) : (
//           // Moon Icon for Light Theme
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
//           />
//         )}
//       </svg>
//       {isDark ? 'Switch to Light' : 'Switch to Dark'}
//     </button>
//   );
// };

// /**
//  * ColorIndicator Component
//  * Displays a colored circle and status text based on the timer value.
//  */
// // const ColorIndicator = ({ seconds, theme }) => {
// //   const isDark = theme === 'dark';

// //   // Determine the state based on seconds
// //   let colorClass = '';
// //   let statusText = '';

// //   if (seconds <= 4) {
// //     colorClass = 'bg-green-500';
// //     statusText = 'Stable';
// //   } else if (seconds <= 9) {
// //     colorClass = 'bg-yellow-500';
// //     statusText = 'Warning';
// //   } else {
// //     colorClass = 'bg-red-600 animate-pulse';
// //     statusText = 'Critical! (Reset Needed)';
// //   }

// //   const indicatorStyles = isDark ? themes.dark.text : themes.light.text;

// //   return (
// //     <div className="flex flex-col items-center p-6 space-y-4">
// //       <div
// //         className={`w-24 h-24 rounded-full ${colorClass} transition-all duration-500 border-4 ${
// //           isDark ? 'border-gray-700' : 'border-white'
// //         }`}
// //       ></div>
// //       <p className={`text-xl font-medium ${indicatorStyles}`}>{statusText}</p>
// //     </div>
// //   );
// // };

// // /**
// //  * TimerDisplay Component
// //  * Shows the elapsed time and a button to reset the timer.
// //  */
// // const TimerDisplay = ({ seconds, theme, resetTimer }) => {
// //   const currentTheme = themes[theme];

// //   return (
// //     <div className="text-center p-6 space-y-6">
// //       <h2 className={`text-6xl font-extrabold ${currentTheme.text} transition-colors duration-300`}>
// //         {seconds}s
// //       </h2>
// //       <p className={`text-sm ${currentTheme.text} opacity-70`}>Time since last reset</p>
// //       <button
// //         onClick={resetTimer}
// //         className={`w-full py-3 rounded-xl transition duration-300 ease-in-out font-bold text-lg ${currentTheme.button} shadow-md`}
// //       >
// //         Reset Timer
// //       </button>
// //     </div>
// //   );
// // };

// // /**
// //  * App Component (Main)
// //  * Manages the global theme and timer state.
// //  */
// // const App = () => {
// //   // 1. Theme State Management
// //   const [theme, setTheme] = useState('light'); // 'light' or 'dark'
// //   const currentTheme = themes[theme];

// //   const toggleTheme = useCallback(() => {
// //     setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
// //   }, []);

// //   // 2. Timer State Management
// //   const [seconds, setSeconds] = useState(0);

// //   const resetTimer = useCallback(() => {
// //     setSeconds(0);
// //   }, []);

// //   // 3. Timer Effect (Interval)
// //   useEffect(() => {
// //     // Set up the interval to increment seconds every 1000ms (1 second)
// //     const intervalId = setInterval(() => {
// //       setSeconds((prevSeconds) => prevSeconds + 1);
// //     }, 1000);

// //     // Clean up the interval when the component unmounts or dependencies change
// //     return () => clearInterval(intervalId);
// //   }, []); // Empty dependency array means this runs once on mount

// //   return (
// //     <div
// //       className={`min-h-screen ${currentTheme.bg} flex items-center justify-center p-4 sm:p-8 transition-colors duration-500 font-inter`}
// //     >
// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
// //         .font-inter {
// //             font-family: 'Inter', sans-serif;
// //         }
// //       `}</style>
      
// //       {/* Main Card Container */}
// //       <div
// //         className={`w-full max-w-sm rounded-3xl p-6 md:p-8 ${currentTheme.cardBg} ${currentTheme.cardShadow} transition-all duration-500 border ${currentTheme.border}`}
// //       >
// //         <div className="flex justify-between items-start mb-6">
// //           <h1 className={`text-3xl font-bold ${currentTheme.text}`}>
// //             Status Monitor
// //           </h1>
// //           {/* Theme Toggle Button */}
// //           <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
// //         </div>

// //         {/* Timer and Reset */}
// //         <TimerDisplay
// //           seconds={seconds}
// //           theme={theme}
// //           resetTimer={resetTimer}
// //         />

// //         {/* Color Indicator */}
// //         <div className="mt-8 pt-6 border-t border-dashed opacity-50">
// //            <ColorIndicator seconds={seconds} theme={theme} />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default App;