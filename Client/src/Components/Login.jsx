import React, { useState } from 'react'
import axios, { } from 'axios'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const Login = () => {
    const [Email, setEmail] = useState("");
    const [Password, setPassword] = useState("");

    const emailSet = (event) => {
        setEmail(event.target.value)
    }
    const passwordSet = (event) => {
        setPassword(event.target.value)
    }
    const setData = async (event) => {
        event.preventDefault ()

        const response = await axios.post("http://localhost:8000/auth/Login", { Email, Password })
        console.log("response:",response.data);
    }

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
            <form onSubmit={setData}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email </Form.Label>
                    <Form.Control type="email" placeholder="Enter email" value={Email} onChange={emailSet} />
                    <Form.Text className="text-muted">

                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Password" value={Password} onChange={passwordSet} />
                </Form.Group>
                <Button variant="primary" type="submit">
                    Submit
                </Button>
            </form>
        </div>
    )
}

export default Login ;
