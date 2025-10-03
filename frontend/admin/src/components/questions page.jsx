import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./css/questions page.css"

export default function Question() {
    let navigate = useNavigate()
    let [question, set_Question] = useState("")
    let [options, set_options] = useState([])
    let Add_opt = () => {
        set_options([...options, ""])
    }

    useEffect(() => {
        if (!localStorage.getItem("user")) {
            navigate("/admin_login")
        }
    }, [navigate])

    let add = (e) => {
        e.preventDefault()
        if(!question){
            return alert("alert add question")
        }

        if(options.length == 0){
            return alert("add options")
        }

        fetch("http://127.0.0.1:8000/add_question/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                "question": question,
                "options": options,
                "token": localStorage.getItem("token")
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                if (data.success) {
                    alert(data.message)
                    set_Question("")
                    set_options([])
                } else {
                    alert(data.message)
                    navigate("/admin_login")
                }
            })
    }

    let add_value = (value, index) => {
        let new_options = [...options];
        new_options[index] = value;
        set_options(new_options)
    }

    let remove_opt = (i) => {
        let new_opt = [...options]
        new_opt = new_opt.filter((val, index) => index !== i)
        set_options(new_opt)
    }

    let logout = (e) => {
        e.preventDefault()
        localStorage.removeItem("user")
        localStorage.removeItem("token")
        navigate("/admin_login")
    }

    let polls = () => {
        navigate("/Polls_list")
    }

    useEffect(() => {
            fetch(" http://127.0.0.1:8000/role_check/",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({"token" : localStorage.getItem("token")})
            }).then(response => response.json())
            .then(data => {
                if (!data.success){
                    navigate("/admin_login")
                }
            }).catch(error => console.error(error)
            )
        })

    return (
        <>
            <div className="body">
                <div className="header">
                    Virtual Polling Interface
                </div>
                <h1>Welcome Admin</h1>
                <div id="add_question">
                    <h2>Create a new Poll</h2>
                    <input type="text" placeholder="Add Question" onChange={(e) => set_Question(e.target.value)} value={question} required/>
                    <br />
                    {options.map((value, i) => (
                        <div className="options"
                        key={i}>
                            <input className="opts" type="text"
                                value={value}
                                key={i}
                                placeholder={`opt${i + 1}`}
                                onChange={(e) => add_value(e.target.value, i)}
                                style={{ margin: "10px 10px 10px 0px" }} />
                            <button onClick={() => remove_opt(i)}>X</button>
                        </div>
                    ))}
                    <br />
                    <div id="que_buttons">
                        <button className="add_opt" onClick={Add_opt}>Add option</button> <br />
                        <button id="add" style={{backgroundColor:"background-color: rgb(0, 128, 0)"}} onClick={add}>Add Question</button><br />
                        <button className="polls" onClick={polls}>View Polls</button>
                    </div>
                    <div id="Log_out">
                        <button onClick={logout}>Log out</button>
                    </div>
                </div>
            </div>
        </>
    )
}