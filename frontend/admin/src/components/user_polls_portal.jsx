import React,{useEffect,useState} from "react";
import { useNavigate } from "react-router-dom"; 

export default function User_Polls_Portal(){
    let navigate = useNavigate()
    let [questions,set_list_of_questions] = useState([])
    
    useEffect(() => {
            fetch(" http://127.0.0.1:8000/polls_list/",{
                method : "GET",
                headers : {
                    "Content-Type" : "application/json"
                }
            })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                if (data.success){
                    set_list_of_questions(data.questions)
                }
            })
            .catch(error => console.error(error))
        },[])

    let logout = (e) => {
        e.preventDefault()
        localStorage.removeItem("user")
        localStorage.removeItem("token")
        navigate("/user_login")
    }

    

    return (
        <>
        <div className="body">
            <div className="header">
                    Virtual Polling Interface
            </div>
            <h1>Welcome to Polls Page</h1>
            <div className="list">
                {
                questions.map((ele,ind) => (
                    <div className="polls" key={ind}>
                        <p>{ele.question_text}</p>
                        <button onClick={() => navigate(`/user/view_question/${ele.id}`)}>Vote Now</button>
                    </div>
                ))
            }
            </div>
            
            <div id="Log_out">
                <button onClick={logout}>Log out</button>
            </div>
        </div>
        </>
    )
}