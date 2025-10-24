import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';
import axios from "axios";


function App() {
  const [allemployee, setAllEmployee] = useState([]);

  const [employeeForm, setemployeeForm] = useState({

name:"",
department: "",
salary: ""
  });

   const fetchAllEmployee = async () => {
    try {
      const response = await axios.get(
        "http://localhost:9000/api/employee",
        {
          headers: {
            'Content-Type': 'application/json',
          
        }}
      );
      setAllEmployee(response.data[0]);
      console.log(allemployee);
    } catch (error) {
      console.error("Error fetching allemployee:", error);
    }
  };

  useEffect(
   () =>{
fetchAllEmployee()
    },[])


  return (
    <>
    <h3>employee table</h3>
     <p>{allemployee.name},</p>
     <p>{allemployee.department},</p>
     <p>{allemployee.salary},</p>

    </>
  )
}

export default App
