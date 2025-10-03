import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./css/que view.css"

export default function View_Question() {
    let { id } = useParams()
    let [question, set_question] = useState("")
    let [options, set_options] = useState([])
    let [is_close,set_is_closed] = useState(false)

    let navigate = useNavigate()
    useEffect(() => {
        fetch(`http://127.0.0.1:8000/question_view/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                if (data.success) {
                    set_question(data.question.question_text)
                    set_options(data.options_list.map(ele => ele.option))
                    if(data.poll_status == true){
                        set_is_closed(true)
                    }else{
                        console.log("issue");
                    }
                } else {
                    alert(data.message)
                }
            })
            .catch(error => console.error(error))
    }, [id])

    let close_poll = () => {
        fetch("http://127.0.0.1:8000/poll_close/",{
            method:"POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body:JSON.stringify({"id" : id})
        })
        .then(response => response.json())
        .then(data => {
            console.log(data)
            if (data.success){
                set_is_closed(true)
                alert(data.message)
            }else{
                alert(data.message)
            }
        }).catch(error => console.error(error)
        )
    }

    let delete_que = () => {
        fetch(`http://127.0.0.1:8000/delete_question/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ "token": localStorage.getItem("token") })
        })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                if (data.success) {
                    alert(data.message)
                    navigate("/Polls_list")
                }
            })
            .catch(error => console.error(error))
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
            <div className="que_body">
                <div className="header">
                    Virtual Polling Interface
                </div>
                <div className="que">
                    <div className="ques_div">
                        <p id="question">{question}</p>
                        {!is_close && <button onClick={close_poll}>Close Poll</button>}
                        {is_close && <button style={{cursor: "none",pointerEvents:"none"}}>Poll Closed</button>}
                        
                    </div>
                    <h3 className="opt_heading">Options</h3>
                    {options.map((ele, ind) => (
                        <div className="opt" key={ind}>
                            <p>{ele}</p>
                        </div>
                    ))}
                </div>
                <div id="buttons">
                    <button onClick={() => navigate(`/results/${id}`)}>Go to the Results</button>
                    <button onClick={() => navigate("/Polls_list")}>Back to Polls</button>
                </div>
                <button id="delete" onClick={delete_que}>Delete Question</button>
            </div>
        </>
    )
}