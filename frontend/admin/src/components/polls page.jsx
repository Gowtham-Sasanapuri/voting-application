import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./css/polls page.css"

export default function Polls() {
    let navigate = useNavigate()
    let [questions, set_list_of_questions] = useState([])
    useEffect(() => {
        fetch(" http://127.0.0.1:8000/polls_list/", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                if (data.success) {
                    set_list_of_questions(data.questions)
                }
            })
            .catch(error => console.error(error))
    }, [])

    useEffect(() => {
        if (!localStorage.getItem("user")) {
            navigate("/admin_login")
        }
    }, [navigate])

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

    let logout = (e) => {
        e.preventDefault()
        localStorage.removeItem("user")
        localStorage.removeItem("token")
        navigate("/admin_login")
    }

    return (
        <>
            <div className="polls_body">
                <div className="header">
                    Virtual Polling Interface
                </div>
                <h1>Welcome Admin</h1>
                <h2>This is the Polls Page</h2>
                <div className="list">
                    <h3>List of Polls</h3>
                    {
                        questions.map((ele, ind) => (
                            <div className="polls" key={ind}>
                                <p>{ele.question_text}</p>
                                <button onClick={() => navigate(`/admin/view_question/${ele.id}`)}>View Poll</button>
                            </div>
                        ))
                    }
                </div>

                <button className="add" onClick={() => navigate("/admin_question")}>Add Question</button>
                <div id="Log_out">
                    <button onClick={logout}>Log out</button>
                </div>
            </div>

        </>
    )
}