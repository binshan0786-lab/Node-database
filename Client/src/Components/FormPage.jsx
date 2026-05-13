
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axios, { } from 'axios'




const FormPage = () => {

  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  const nameChange = (event) => {
    setName(event.target.value)
  }
  const emailChange = (event) => {
    setEmail(event.target.value)
  }
  const passwordChange = (event) => {
    setPassword(event.target.value)
  }


  const submitData = async (event) => {
    event.preventDefault()
    const response = await axios.post(" http://localhost:8000/auth/Register", { Name, Email, Password })
    console.log(response);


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

      <Form onSubmit={submitData}>
        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Name</Form.Label>
          <Form.Control type="Name" placeholder="Name" value={Name} onChange={nameChange} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email </Form.Label>
          <Form.Control type="email" placeholder="Enter email" value={Email} onChange={emailChange} />
          <Form.Text className="text-muted">

          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" value={Password} onChange={passwordChange} />
        </Form.Group>
        {/* <Form.Group className="mb-3" controlId="formBasicCheckbox">
        <Form.Check type="checkbox" label="Check me out" />
      </Form.Group> */}
        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    </div>
  )
}


export default FormPage