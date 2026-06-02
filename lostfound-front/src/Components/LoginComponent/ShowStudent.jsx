import React, { useState,useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { getUser} from "../../Services/LoginService";
import '../../DisplayView.css';
 
const ShowStudent=()=>{
const [lostFoundUser,setLostFoundUser] = useState({
    username:"",
    password: "",
    personalName:"",
    email:"",
    role:"",
});
let navigate = useNavigate();
const setStudentRecord=()=>{
 getUser().then((response)=>{
    setLostFoundUser(response.data);
    });
}
     
useEffect(() => {
setStudentRecord();
}, []);
 
const returnBack=()=>{
navigate('/student-menu');
}
}
export default ShowStudent;
 