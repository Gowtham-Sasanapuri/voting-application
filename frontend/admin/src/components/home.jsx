import React from "react";
import { useNavigate } from "react-router-dom";
import "./css/home.css"

export default function Home() {
    let navigate = useNavigate()

    let admin = () => {
        navigate("admin_login")
    }

    let user = () => {
        navigate("/user_login")
    }

    return (
        <>
        <div className="body">
            <div className="header">
                Virtual Polling Interface
            </div>
            <div className="content">
                Welcome to the Online Voting System — a simple and secure platform designed to make digital elections fast and efficient. This application allows administrators to create polls with multiple options, while users can easily cast their votes through a clean and responsive interface. Built using Django for the backend and React for the frontend, the system ensures real-time interactions and smooth performance. Votes are securely validated to prevent duplication or tampering, maintaining the integrity of the process. Whether it's for school elections, organizational decisions, or community polls, this system offers flexibility and reliability. Admins can manage questions and options with ease, and results are instantly visible after voting. The platform is fully responsive and works seamlessly across devices. Its clean API structure ensures data consistency and performance. With a focus on transparency, accessibility, and speed, this Online Voting System provides everything needed for a modern voting experience.
            </div>
            <div className="buttons">
                <button className="btn"  onClick={admin}>Are you a Admin</button>
                <button className="btn" onClick={user}>Are you a Regular User</button>
            </div>
        </div>
        </>
    )
}