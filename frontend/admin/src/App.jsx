import React from "react";
import { BrowserRouter as Router, Route, Routes} from "react-router-dom"
import Admin_login from "./components/admin login.jsx"
import Question from "./components/questions page.jsx"
import Polls from "./components/polls page.jsx";
import View_Question from "./components/question view.jsx"
import Home from "./components/home.jsx";
import User_Registration from "./components/user_registration.jsx";
import User_login from "./components/user_login.jsx";
import User_Polls_Portal from "./components/user_polls_portal.jsx";
import User_Question_view from "./components/user question view.jsx";
import Results from "./components/results.jsx";


function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path="" element={<Home></Home>}></Route>
          <Route path="/user_registration" element={<User_Registration></User_Registration>}></Route>
          <Route path="/user_login" element={<User_login></User_login>}></Route>
          <Route path="/admin_login" element={<Admin_login></Admin_login>}></Route>
          <Route path="/admin_question" element={<Question></Question>}></Route>
          <Route path="/Polls_list" element={<Polls></Polls>}></Route>
          <Route path="/admin/view_question/:id" element={<View_Question></View_Question>}></Route>
          <Route path="/user/polls" element = {<User_Polls_Portal></User_Polls_Portal>}></Route>
          <Route path="/user/view_question/:id" element={<User_Question_view></User_Question_view>}></Route>
          <Route path="/results/:id" element={<Results></Results>}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
