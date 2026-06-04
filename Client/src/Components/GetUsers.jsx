import React, { useState, useEffect } from 'react'
import Table from 'react-bootstrap/Table';
import axios, { } from 'axios';
import { Await, useNavigate } from "react-router-dom"
import { GrView } from "react-icons/gr";
import { MdDelete } from "react-icons/md";
import { AiTwotoneEdit } from "react-icons/ai";



<style>

</style>

const GetUsers = () => {

    const [data, setData] = useState([])
    const navigate = useNavigate()

    const getdata = async () => {
        const response = await axios.get('http://localhost:8000/auth/getuser');
        // console.log("respose :", response.data);
        setData(response.data)

    }

    useEffect(() => {
        getdata()
    }, [])

    const setNavigation = (userId) => {
        navigate(`/getByid/${userId}`)
    }
    const updated = (userId) => {
        navigate(`/updateUser/${userId}`)
    }
    const deleteUser = async (userId) => {
        const responsee = await axios.delete(`http://localhost:8000/auth/deleteUser/${userId}`);
        console.log("respose :", responsee.data);
        
        const updatedUser = data.filter((item)=>item._id !== userId)

        setData(updatedUser)

    }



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
                            <td className='button'><GrView onClick={() => setNavigation(data._id)} />
                                <AiTwotoneEdit onClick={() => updated(data._id)} />
                                <MdDelete onClick={() => deleteUser(data._id)} /> </td>


                        </tr>
                    ))}
                </tbody>
            </Table>

        </div>
    )
}

export default GetUsers;






// const num = [2,33,44,55,6,7,888]


// const sss = num.filter((data)=>{
//    return  data > 20
// })


// console.log('====================================');
// console.log(sss);
// console.log('====================================');