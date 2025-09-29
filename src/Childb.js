import React, { useContext } from "react";
import {UserContext} from "./App";

function Childb(){

    const user =useContext(UserContext);
    return(
        <>
        <h1>"this page is Childb"</h1>
        <p>{user.coll}</p>
        </>
    )
}
export default Childb ;