import { Box, Button, Paper, TextField } from '@mui/material';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const SingleData = () => {
  let [singleUserData, setSingleUserData] = useState();
  let {id} = useParams();
  let navigate = useNavigate();
  useEffect(()=>{
    axios
    .get(`http://localhost:3000/users/${id}`)
    .then((res)=>setSingleUserData(res.data))
    .catch((err)=>console.log(err))
  }, [])

  let Update = () =>{
    axios
    .put(`http://localhost:3000/users/${id}`, singleUserData)
    .then(()=>{
      alert("Data successfully Updated");
      navigate('/')
    })
  }

  console.log(singleUserData)

  return (
    <Paper sx={{padding:"10px"}}>
      <h1>Update your Details:</h1>
      {singleUserData && 
      <Box>
      <TextField onChange={(e)=>setSingleUserData({...singleUserData, name:e.target.value})} sx={{marginBottom:"20px"}} fullWidth label="Name"
          defaultValue={singleUserData.name}/>

      <TextField onChange={(e)=>setSingleUserData({...singleUserData, username:e.target.value})} sx={{marginBottom:"20px"}} fullWidth label="Username"
          defaultValue={singleUserData.username}/>

      <TextField onChange={(e)=>setSingleUserData({...singleUserData, email:e.target.value})} sx={{marginBottom:"20px"}} fullWidth label="Email"
          defaultValue={singleUserData.email}/>

      <TextField onChange={(e)=>setSingleUserData({...singleUserData, phone:e.target.value})} sx={{marginBottom:"20px"}} fullWidth label="Number"
          defaultValue={singleUserData.phone}/>

          <Button onClick={Update} variant='contained'>Submit Data</Button>
          </Box>
          }
    </Paper>
  )
}

export default SingleData
