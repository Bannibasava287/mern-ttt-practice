import { useState } from "react";

export default function Signup(){

    const [userForm, setUserForm]=useState({

        fname:'',
        mname:'',
        lname:'',
        gender: '',
        dob:'',
        phoneno:'',

    });
    const sendData=(e)=>{

        e.preventDefault();
        console.log(userForm);
    }

    return (

        <>

        
        </>
    );

}