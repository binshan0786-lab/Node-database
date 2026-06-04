import React from 'react'
import axios, { } from "axios"
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';


const UpdateUsers = () => {

    const [Name, setName] = useState("");
    const [Email, setEmail] = useState("");
    const [Password, setPassword] = useState("");

    const { id } = useParams();

    const nameChangee = (event) => {
        setName(event.target.value)
    }
    const emailChangee = (event) => {
        setEmail(event.target.value)
    }
    const passwordChangee = (event) => {
        setPassword(event.target.value)
    }

    const fetchDatas = async () => {
        console.log("");

        const Response = await axios.get(` http://localhost:8000/auth/getuser/${id}`);


        console.log("fsdfsfs", Response.data);
        const { data } = Response;

        setName(data.Name);
        setEmail(data.Email);
        setPassword(data.Password);

    };


  



 

    const upadateDetails = async (event) => {
        event.preventDefault();

        const response = await axios.put(`http://localhost:8000/auth/updateUserr/${id} `, { Name, Email, Password });
        console.log("update Successfully", response.data);


    };


    useEffect(() => {
        fetchDatas();
    }, []);

    return (
        <div style={{
            width: "80%",
            margin: "auto",
            border: "solid",
            padding: "40px",
            backgroundColor: "lightblue",
            borderRadius: "20px",
            marginTop: "50px"
        }}>

            <Form onSubmit={upadateDetails}>
                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="Name" placeholder="Name" value={Name} onChange={nameChangee} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email </Form.Label>
                    <Form.Control type="email" placeholder="Enter email" value={Email} onChange={emailChangee} />
                    <Form.Text className="text-muted">

                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Password" value={Password} onChange={passwordChangee} />
                </Form.Group>
                <Button variant="primary" type="submit">
                    Submit
                </Button>
            </Form>
        </div>
    )
}

export default UpdateUsers
