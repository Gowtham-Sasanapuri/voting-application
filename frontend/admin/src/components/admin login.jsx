import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./css/admin login.css"

export default function Admin_login() {
    let navigate = useNavigate();
    let [admin_username, set_admin] = useState("");
    let [admin_password, set_password] = useState("");

    useEffect(() => {
        console.log("one")
        if (localStorage.getItem("user") && localStorage.getItem("token")) {
            fetch("http://127.0.0.1:8000/admin_auto_login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ "username": localStorage.getItem("user"), "token": localStorage.getItem("token") })
            })
                .then(response => response.json())
                .then(data => {
                    console.log(data)
                    if (data.success && data.message === "Admin") {
                        navigate("/Polls_list")
                    } else {
                        console.log(data.message)
                    }
                })
        }
    }, [navigate])

    

    let submit = (e) => {
        e.preventDefault();
        fetch("http://127.0.0.1:8000/admin_login/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ "username": admin_username, "password": admin_password })
        })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                if (data.success) {
                    localStorage.setItem("user", data.user)
                    localStorage.setItem("token", data.token)
                    navigate("/Polls_list")
                } else {
                    console.log(data.message)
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
                <h1>Admin Login Page</h1>
                <form onSubmit={submit}>
                    <label htmlFor="admin_username">UserName : <input type="text" id="admin_username" name="admin_username" onChange={(e) => set_admin(e.target.value)} required /></label><br />
                    <label htmlFor="admin_password">Password : <input type="password" name="admin_password" id="admin_password" onChange={(e) => set_password(e.target.value)} required /></label> <br />
                    <input type="submit" value="Submit" />
                </form>
                <button id="home_btn" onClick={() => navigate("/")}>Go to Home</button>
            </div>
        </>
    )
}