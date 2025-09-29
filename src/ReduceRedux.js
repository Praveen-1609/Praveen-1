import React, { useReducer } from "react";


export const initialState = { 
    count :[]

 };


 export function ReduceRedux(state, action) {
    switch (action.type) {
        case "INCRE":
            return { count: [...state.count ,action.product] };
       

       case "DECRE": {
  const index = state.count.findIndex(item => item.id === action.product.id);
  if (index === -1) return state;  

  const newCount = [...state.count];
  newCount.splice(index, 1);  

  return { count: newCount };
}


        case "RESET":
            return { count :0 };

        default:
            return state;
    }
}