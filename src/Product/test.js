import React, { useState } from "react";

function Formval() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState({});


    const handleSubmit = (e) => {
        e.preventDefault();

        let newErrors ={};
      

        console.log(password,error,username)


        if(!username){
            console.log("Error:username is required");
            newErrors.username="username is required";
            
        }


          if(!password){
            console.log("Error:password is required");
            newErrors.password="password is required";
        }
        
       else if(password.length<=8) newErrors.passwordLength ="Enter 8 char/digits password"


        setError(newErrors);
        console.log(newErrors);
      
    };

    return (
      <center>
        <form onSubmit={handleSubmit}>
            <h2>Login page</h2>
            Username:
            <input 
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            />
            {error && <p style={{color:'red'}}>{error.usernameRegex}</p>}
            {error && <p style={{color:'red'}}>{error.username}</p>}

    

    Password : 
    <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p style={{color:'red'}}>{error.password}</p>}
            {error && <p style={{color:'red'}}>{error.passwordLength}</p>}
            {error && <p style={{color:'red'}}>{error.passwordRegex}</p>}

            {/* <br /><br /> */}


         

            {/* <button type="submit">Register</button>
            <br></br> */}
         
            <button type="Submit">Login</button>
        </form>
         <h1>hi... Wellcome {username}</h1>
        </center>
        
    );
}

export default Formval;









