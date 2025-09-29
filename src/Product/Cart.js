import React, { useReducer } from "react";
import { initialState, reducer } from "./Reducer";

export function Cart(){
    const[state,dispatch]=useReducer(reducer,initialState);
    return(
        <button style={{background:'bule'}} onClick={()=>dispatch({type:"Clear"})} >Clear</button>
    )
}