import React from "react";
import './Header.css';
import {Route,Routes,useNavigate,Link } from "react-router-dom";
import Store from './Store';
import User from "./User";

// import Ipad from './Ipad';
// import Iphone from './Iphone';
// import Watch from './Watch';
// import Vision from './Vision';
// import Airpods from './Airpods';
// import TvHome from './TvHome';
// import Entertainment from './Entertainment';
// import Accessories from './Accessories';
// import Support from './Support';





const Header = () =>{
    
   const navigate = useNavigate();
    return(
        <>
      

        <nav className="Header">

            <ul className="ulHeader">
            <li><img src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png" alt="apple logo" width="30" height="20" /> </li>

           <li><Link to="/Store"></Link>Store</li>
            <Link to="/User/102"><li>Ipad</li></Link>

          
                <li>Iphone</li>
                <li>Watch</li>
                <li>Vision</li>
                <li>Airpods</li>
                <li>TvHome</li>
                <li>Entertainment</li>
                <li>Accessories</li>
                <li>Support</li>
            </ul>

        </nav>
     
     <Routes>
        <Route path="/"/>
     <Route path="/Store/*" element={<Store/>}/>
     <Route path="/User/:id" element={<User/>}/>
     {/* <Route path="/" element={<Ipad/>}/>
     <Route path="/" element={<Iphone/>}/>
     <Route path="/" element={<Watch/>}/>
     <Route path="/" element={<Vision/>}/>
     <Route path="/" element={<Airpods/>}/>
     <Route path="/" element={<TvHome/>}/>
     <Route path="/" element={<Entertainment/>}/>
     <Route path="/" element={<Accessories/>}/>
     <Route path="/" element={<Support/>}/> */}
     </Routes>
     
      <button onClick={() => navigate("/Store")}>Navigate</button>
      

    </>
    )

}
export default Header;