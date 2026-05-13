import React, { useState , useEffect} from 'react'
import Table from 'react-bootstrap/Table';
import axios, { } from 'axios';


const GetUsers = () => {

    const [data, setData] = useState([])

    const getdata = async () => {
        const response = await axios.get('http://localhost:8000/auth/getuser')
        console.log("respose :", response.data);
        setData(response.data)

    }



    useEffect(() => {
        getdata()
    }, [])

    return (
        <div >
            
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th> Name</th>
                            <th>Email</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((data) => (

                        <tr>
                            <td>{data.Name}</td>
                            <td>{data.Email}</td>
                            <td><button onClick={() => setNavigation() }>view</button></td>
                    
                        </tr>
                      ))}
                    </tbody>
                </Table>
            
        </div>
    )
}

export default GetUsers;
