import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import {jwtDecode} from 'jwt-decode'
import "./css/results.css"

export default function Results(){
    let navigate = useNavigate()
    let {id} = useParams()
    let [most_liked,set_liked] = useState("")
    let [options,set_options] = useState([])
    let [image,setImage] = useState("")
    let [role,set_role] = useState("")

   function find_max(opt) {
    if (opt.length === 0) return;
    let maxVotes = Math.max(...opt.map(ele => ele.votes));
    if (maxVotes === 0) return;
    let winners = opt.filter(ele => ele.votes === maxVotes).map(ele => ele.option);
    
    set_liked(winners.join(", "));
    }

    useEffect(() => {
        let token = localStorage.getItem("token")
        let data = jwtDecode(token)
        set_role(data.role)
    })


    useEffect(() => {
        fetch(`http://127.0.0.1:8000/results/${id}/`,{
            method:"GET",
            headers : {
                "Content-Type":"application/json"
            }
        }).then(response => response.json())
        .then(data => {
            console.log(data)
            if(data.success){
                setImage(`data:image/png;base64,${data.image}`)
                set_options(data.options)
                find_max(data.options)
            }else{
                alert("something went wrong reload the page")
            }
        })
    },[id])

    let back_to_polls = () => {
        if(role === "admin"){
            navigate("/Polls_list")
        }else if(role === "user"){
            navigate("/user/polls")
        }
    }
    return (
        <>
        <div className="body">
            <div className="header">
                    Virtual Polling Interface
            </div>
            <h1>Welcome to the Results</h1>
            <table className="result">
            <tr>
                <th>option</th>
                <th>votes</th>
            </tr>
            {options.map((ele,ind) => (
                <tr key={ind}>
                    <td>{ele.option}</td>
                    <td>{ele.votes}</td>
                </tr>
            ))}
        </table>
        {image && <img src={image} alt="voting Result"/>}
        <h3 id="liked">Most Liked option : <span>{most_liked? most_liked:"not yet"}</span></h3> 
        <button className="Polls" onClick={back_to_polls}>Go back to Polls</button>
        </div>
        </>
    )
}