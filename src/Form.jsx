import {React, useState , useEffect , useRef} from 'react';
import './from.css';
import jschild from './jschild';
function Kara(){
    const nameref=useRef();

    const passref=useRef();
    const[user,setUser]=useState('');
    function handlechange(e){
        console.log(e.target.value);
        setUser(e.target.value);
    }
    function handlepass(e){
        console.log(e.target.value)
    }
    function submitaction(e){
        e.preventDefault()
        console.log("name",nameref.current.value);
        console.log("pass",passref.current.value);
    }
    return (
        <>
        <form onSubmit={submitaction}>
            username<input type='text' ref={nameref} />
            
            password<input type='password' ref={passref} />

            <button type='submit'>submit</button>
        </form>
        <h1>I AM {user}</h1>
        <jschild/>

        </>
    )
}
export default Kara;




    // const[user,setUser]=useState('');
    // function handlechange(e){
    //     console.log(e.target.value);
    //     setUser(e.target.value);

    // }
    // function handlepass(e){
    //     console.log(e.target.value)
    // }
    // return (
    //     <>
    //     <form action="">
    //         USERNAME:
    //         <input type='text' onChange={handlechange} />
    //         <br>
    //         </br>
    //         PASSWORD:
    //         <input type='password' onChange={handlepass} />

    //         <button type='submit'>submt</button>
    //     </form>
    //     <h1>hi {user}</h1>

    //     </>
    // )

