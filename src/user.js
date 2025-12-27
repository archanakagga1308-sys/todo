import React, {useState} from 'react';


function LoginForm()
{
    const [name,setName]=useState("");
    const [password,setPassword]=useState("");
    const users=(e)=>{
        e.preventDefault();
        const userData={
            name:name,
            password:password
        };
        localStorage.setItem("user",JSON.stringify(userData));
        alert("User data has been stored in Local Storage");
        setName("");
        setPassword("");
    };

    const fetchUser=()=>{
        const storedUser=JSON.parse(localStorage.getItem("users"));

        if(storedUser){
            console.log(storedUser.name);
            console.log(storedUser.password);
            alert(
                `Stored User Name: ${storedUser.name}\nStored Password : ${storedUser.password}`
            );
        }
        else{
            alert("No user found in local storage");
        }
    };
        
    return(
        <form onSubmit={users}>
        <input 
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e)=>setName(e.target.value)} 
        required
        />
        <br/>
         <input 
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)} 
        required
        />
        <br/>
        <button onClick={users}>Submit</button>
        <button onClick={fetchUser}>Fetch Data</button>
    </form>
    );
};
export default LoginForm;
 