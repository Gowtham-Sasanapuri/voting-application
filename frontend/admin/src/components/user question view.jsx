import React, { useEffect, useState } from "react";
import { useNavigate,useParams } from "react-router-dom";
import "./css/user question view.css"

export default function User_Question_view(){
    let {id} = useParams()
    let [voted,set_vote] = useState(false)
    let [question,set_question] = useState("")
    let [options_list,set_options] = useState([])
    let [voted_option,set_voted_option] = useState("")
    let [closed,set_closed] = useState(false)
    let navigate = useNavigate();

    useEffect(() => {
        fetch("http://127.0.0.1:8000/check_vote/",{
            method:"POST",
            headers:{
                "Content-Type" : "application/json"
            },
            body:JSON.stringify({"id" : id,"user": localStorage.getItem("user")})
        }).then(response => response.json())
        .then(data => {
            console.log(data)
            if (data.voted){
                set_vote(true)
            }
        }).catch(error => console.error(error))
    })
    

    useEffect(() => {
        fetch(`http://127.0.0.1:8000/vote_page/${id}/`,{
            method:"POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({"username":localStorage.getItem("user")})
        })
        .then(response => response.json())
        .then(data => {
            console.log(data)
            if(data.success && data.message == "vote"){
                set_question(data.question.question_text)
                set_options(data.options_list.map((ele) => ele.option))
            }else if(data.success && data.message == "closed"){
                set_closed(true)
            }
        })
        .catch(error => console.error(error))
    },[id])

    let vote = () => {
        
        if(!voted_option){
            return alert("select one option")
        }

        fetch("http://127.0.0.1:8000/apply_vote/",{
            method:"POST",
            headers:{
                "Content-Type" : "application/json"
            },
            body:JSON.stringify({"id" : id,"option":voted_option,"user": localStorage.getItem("user")})
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            if (data.success){
                set_vote(true)
                alert(data.message)
            }else{
                alert(data.message)
            }
        }).catch(error => console.error(error))
    }

    useEffect(() => {
            fetch("http://127.0.0.1:8000/user_role_checker/",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({"token":localStorage.getItem("token")})
            }).then(response => response.json())
            .then(data => {
                if(!data.success){
                    navigate("/user_login")
                }
            }).catch(error => console.error(error)
            )
        },[navigate])
   

    return (
        <>
        <div className="body">
            <div className="header">
                    Virtual Polling Interface
            </div>
            {!voted && !closed &&
            <div className="ques">
                <p id="questions">{question}</p>
                {options_list.map((ele,ind) => (
                    <div className="opti" key={ind} onClick={() => set_voted_option(ele)} >
                        <input type="radio" name="option" id={ind} value={ele} onChange={(e) =>set_voted_option(e.target.value)} checked={voted_option === ele}/>
                        <label htmlFor={ind}>{ele}</label>     
                    </div>
                ))}
                <button id="Vote" onClick={vote} >Vote</button>
                </div>}
            {voted && !closed &&
            <div>
                <h1>You have already Voted</h1>
                {/* <button onClick={() => navigate(`/results/${id}`)}>Go to the Results</button> */}
                </div>}  
            {closed && 
            <div>
                 <h1>This poll has already closed</h1> 
                 </div>
                } 
                <button className="Polls" onClick={() => navigate("/user/polls")}>Go back to Polls</button>
                <button className="Results" onClick={() => navigate(`/results/${id}`)}>Go to the Results</button>
        </div>
        
        </>
    )
}