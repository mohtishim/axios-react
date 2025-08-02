import { Box, Button, Paper, TextField } from '@mui/material';
import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AddUser = () => {
    let [addUserData, setAddUserData] = useState({
        name: '',
        username: '',
        email: '',
        phone: '',
    })
    let navigate = useNavigate();

    let addUser = () =>{
        axios
        .post('http://localhost:3000/users', addUserData)
        .then(()=>{
            alert("User Successfully Added");
            navigate('/')
        })
    }

  return (
    <>
    <Paper sx={{padding:"10px"}}>
      <h1>Submit your Details:</h1>          
    </Paper>
    <Box>
      <TextField onChange={(e)=>setAddUserData({...addUserData, name:e.target.value})} sx={{marginBottom:"20px"}} fullWidth label="Name"/>

      <TextField  onChange={(e)=>setAddUserData({...addUserData, username:e.target.value})} sx={{marginBottom:"20px"}} fullWidth label="Username"/>

      <TextField  onChange={(e)=>setAddUserData({...addUserData, email:e.target.value})} sx={{marginBottom:"20px"}} fullWidth label="Email"/>

      <TextField  onChange={(e)=>setAddUserData({...addUserData, phone:e.target.value})} sx={{marginBottom:"20px"}} fullWidth label="Number"/>

        <Button onClick={addUser} variant='contained'>Submit New User</Button>
          </Box>
    </>
  )
}

export default AddUser
