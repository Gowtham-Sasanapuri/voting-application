import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./css/user login.css"

export default function User_login(){
    let navigate = useNavigate();
    let [username,set_username] = useState("")
    let [password,set_password] = useState("")

    useEffect(() => {
            console.log("one")
            if (localStorage.getItem("user") && localStorage.getItem("token")){
            fetch("http://127.0.0.1:8000/admin_auto_login/",{
                method : "POST",
                headers : {
                    "Content-Type" : "application/json"
                },
                body :JSON.stringify({"username":localStorage.getItem("user"),"token" : localStorage.getItem("token")})
            })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                if (data.success){
                    // alert(data.message)
                    navigate("/user/polls")
                }else{
                    console.log(data.message)
                }
            })
        }
        },[navigate])

    let submit = (e) => {
        e.preventDefault()
        fetch("http://127.0.0.1:8000/user_login/",{
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({"username_or_mail":username,"password":password})
        })
        .then(response => response.json())
        .then(data => {
            console.log(data)
            if (data.success){
                localStorage.setItem("user",data.user)
                localStorage.setItem("token",data.token)
                set_username("")
                set_password("")
                alert(data.message)
                navigate("/user/polls")
            }else{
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
            <h1>Login Page</h1>
            <form onSubmit={submit} id="form">
                Username or Mail-id <input type="text" 
                onChange={(e) => set_username(e.target.value)}
                value={username}
                required
                placeholder="username or e-mail"/> <br />
                Password <input type="password" 
                onChange={(e) => set_password(e.target.value)}
                value={password}
                required
                placeholder="password"/> <br />
                <input type="submit" value="Submit" />
            </form>

            <p>Don't have an account <span style={{cursor: "pointer"}} onClick={() => navigate("/user_registration")}>Register Here</span></p>
            <button id="home_btn" onClick={() => navigate("/")}>Go to Home</button>
        </div>
        
        </>
    )
}