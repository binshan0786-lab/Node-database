import react from 'react';
import FormPage from './Components/FormPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './Pages/NavBar';
import Login from './Components/Login';
import GetUsers from './Components/getUsers';
import UserDetails from './Components/UserDetails';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import UpdateUsers from './Components/UpdateUsers';



const App = () => {
   return (
    <>
   <BrowserRouter>
   <Routes>
      <Route path= "/login" element= {<Login/>}/>
      <Route path= "/" element= {<GetUsers/>}/>
      <Route path= "/getByid/:id" element= {<UserDetails/>}/>
      <Route path="/updateUser/:id" element= {<UpdateUsers/>}/>
   </Routes>
   </BrowserRouter>


    </>
   )
}
export default App