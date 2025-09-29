// import ReduceRedux,{initialState }  from "./Reduceredux";
import {createStore} from 'redux';
import {ReduceRedux,initialState } from "./ReduceRedux"; 


export const Store=createStore(ReduceRedux , initialState)