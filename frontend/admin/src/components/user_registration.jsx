import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function User_Registration(){
    let navigate = useNavigate()
    let [username,set_username] = useState("")
    let [password,set_password] = useState("")
    let [mail,set_mail] = useState("")

    let submit = (e) => {
        e.preventDefault()
        fetch("http://127.0.0.1:8000/user_registration/",{
            method : "POST",
            headers : {
                "Content-Type" : "application/json",
            },
            body : JSON.stringify({"user_username" : username,
                "password" : password,
                "e_mail" : mail
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log(data)
            if (data.success){
                set_mail("")
                set_password("")
                set_username("")
                alert(data.message)
                navigate("/user_login")
            }
            else{
                alert(data.message)
            }
        })
        .catch(error => console.error(error))
    }

    return (
        <>
        <div className="body">
            <div className="header">
                    Virtual Polling Interface
            </div>
            <h1>Registration Page</h1>
            <form style={{height:"55%"}} onSubmit={ submit} id="form">
                Username : <input type="text" 
                required
                placeholder="Username"
                onChange={(e) => set_username(e.target.value)}
                value={username}/> <br />
                password : <input type="password" 
                required
                placeholder="Password"
                onChange={(e) => set_password(e.target.value)}
                value={password}/> <br />
                E-mail : <input style={{width:"55%",height:"10",fontSize:"1.3rem",color:"#0f52ba"}} type="email" 
                required 
                placeholder="E-mail"
                onChange={(e) => set_mail(e.target.value)}
                value={mail}/> <br />
                <input type="submit" value="Register" />
            </form>
            <p>Already have an account <span style={{cursor: "pointer"}} onClick={() => navigate("/user_login")}>Login Here</span></p>
            <button id="home_btn" onClick={() => navigate("/")}>Go to Home</button>
        </div>
        </>
    )
}