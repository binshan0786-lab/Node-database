import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios, { } from "axios"

const UserDetails = () => {

  const { id } = useParams();
  const [data, setdata] = useState({})

  // console.log("response",id);


  const getdetails = async () => {
    const response = await axios.get(`http://localhost:8000/auth/getuser/${id}`);
    console.log("responssss:", response.data);
    setdata(response.data)


  }

  useEffect(() => {
    getdetails()
  }, [id])


  return (
    <div style={{ width: "50%",
            margin: "auto",
            border: "solid",
            padding: "20px",
            backgroundColor: "lightblue",
            borderRadius: "20px",
            marginTop: "50px",
            fontSize: "10px"}}>
      <h1>Name : {data.Name}</h1>
      <h1>Email : {data.Email}</h1>
    </div>
  );
}

export default UserDetails ;
