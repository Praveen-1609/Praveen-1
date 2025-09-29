import React, { useState } from "react";

function Formval() {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [cpassword, setcPassword] = useState("");
    const [filde, setFilde] = useState("");
    const [age, setAge] = useState("");
    const [error, setError] = useState({});
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passworRegex = /^[0-9._%+-]{16,}$/;
    const usernameRegex=/^@[a-zA-Z0-9]$/;


    const handleSubmit = (e) => {
        e.preventDefault();

        let newErrors ={};
      

        console.log(email,password,error,username)


        if(!username){
            console.log("Error:username is required");
            newErrors.username="username is required";
            
        }
        else if(!usernameRegex.test(username)) newErrors.usernameRegex="Username is invalide"


        if(!age){
            console.log("Error:ageis required");
            newErrors.username="age is required";

        }
        else if(age<16) newErrors.age="the age is invalide"


        if(!email){
            console.log("Error:Email is required");
            newErrors.email="Email is required";
        }
        else if (!emailRegex.test(email)) newErrors.emailRegex ="Email id invalid"

          if(!password){
            console.log("Error:password is required");
            newErrors.password="password is required";
        }
        
       else if(!passworRegex.test(password)) newErrors.passwordRegex="some char are not allowed"
       else if(password.length<=8) newErrors.passwordLength ="Enter 8 char/digits password"
       else if(password != cpassword) newErrors.passwordConfrim ="The passwor is not match"


        setError(newErrors);
        console.log(newErrors);
      
    };

    return (
      
        <form onSubmit={handleSubmit}>
            <h2>Register Form</h2>
            
            <input 
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            />
            {error && <p style={{color:'red'}}>{error.usernameRegex}</p>}
            {error && <p style={{color:'red'}}>{error.username}</p>}



            <input
            type="text"
            placeholder="Enter Filde"
            value={filde}
            onChange={(e)=> setFilde(e.target.value)}
            />
            <br></br>
            <br></br>

            <input
            type="number"
            placeholder="Enter Age"
            value={age}
            onChange={(e)=> setAge(e.target.value)}

            />
            {error && <p style={{color:'red'}}>{error.age}</p>}
            {/* <br></br>
            <br></br> */}

    
    {/* Email : */}
     <input
                type="text"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            {error && <p style={{color:'red'}}>{error.email}</p>}
            {error && <p style={{color:'red'}}>{error.emailRegex}</p>}

    {/* <br /><br/> */}

    {/* Password :  */}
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


    {/* confirm Password : */}
     <input 
            type="password"
            placeholder="confirm password"
            value={cpassword}
            onChange={(e) => setcPassword(e.target.value)}
            /> 
            {error && <p style={{color:'red'}}>{error.passwordConfrim}</p>}


            {/* <br></br> */}
            {/* <br></br> */}

            <button type="submit">Register</button>
            <br></br>
         
            <button type="Submit">Login</button>
        </form>
        
        
    );
}

export default Formval;


















// import React, { useState } from "react";

// function Formval() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [cpassword, setcPassword] = useState("");
//     const [error, setError] = useState({});
//     const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     const passworRegex = /^[a-zA-Z0-9._%+-]{8,}$/;


//     const handleSubmit = (e) => {
//         e.preventDefault();

//         let newErrors ={};
      

//         console.log(email,password,error)

//         if(!email){
//             console.log("Error:Email is required");
//             newErrors.email="Email is required";
//         }
//         else if (!emailRegex.test(email)) newErrors.emailRegex ="Email id invalid"

//           if(!password){
//             console.log("Error:password is required");
//             newErrors.password="password is required";
//         }
        
//        else if(!passworRegex.test(password)) newErrors.passwordRegex="some char are not allowed"
//        else if(password.length<=5) newErrors.passwordLength ="Enter 6 char/digits password"
//        else if(password != cpassword) newErrors.passwordConfrim ="The passwor is not match"


//         setError(newErrors);
//         console.log(newErrors);
      
//     };

//     return (
      
//         <form onSubmit={handleSubmit}>
//             <h2>Login Form</h2>

    
//     {/* Email : */}
//      <input
//                 type="text"
//                 placeholder="Enter Email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//             />
//             {error && <p style={{color:'red'}}>{error.email}</p>}
//             {error && <p style={{color:'red'}}>{error.emailRegex}</p>}

//     {/* <br /><br/> */}

//     {/* Password :  */}
//     <input
//                 type="password"
//                 placeholder="Enter Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//             />
//             {error && <p style={{color:'red'}}>{error.password}</p>}
//             {error && <p style={{color:'red'}}>{error.passwordLength}</p>}
//             {error && <p style={{color:'red'}}>{error.passwordRegex}</p>}

//             {/* <br /><br /> */}


//     {/* confirm Password : */}
//      <input 
//             type="password"
//             placeholder="confirm password"
//             value={cpassword}
//             onChange={(e) => setcPassword(e.target.value)}
//             /> 
//             {error && <p style={{color:'red'}}>{error.passwordConfrim}</p>}


//             {/* <br></br> */}
//             {/* <br></br> */}

//             <button type="submit">Login</button>
//         </form>
        
        
//     );
// }

// export default Formval;

