import React from "react";
import './Header.css';
import { useNavigate,useParams } from "react-router-dom";



const Ipad=()=>{
    const navigate=useNavigate();
    const userId=useParams();
    return(
<>
{userId}
<div className="App">
    <img src=""></img>
</div>

</>

    )


}
export default Ipad;