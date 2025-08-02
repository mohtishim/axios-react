import { Box, Button, Paper } from '@mui/material'
import React, { useEffect, useState } from 'react'
import BasicTable from '../Components/Table/Table'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  let [userData, setUserData] = useState();
  let navigate = useNavigate();
  useEffect(()=>{
    axios
    .get('http://localhost:3000/users')
    .then((res)=>setUserData(res.data))
    .catch((err)=>console.log(err))
  }, [])
  console.log(userData)
  return (
    <div>
      <Box sx={{display:"flex", justifyContent:"right", marginBottom:"20px"}}>
        <Button onClick={()=>navigate('/adduser')} variant="contained">
        Add User
      </Button>
      </Box>
      <Paper>
        {
          userData && <BasicTable userData={userData}/>
        }
      </Paper>
    </div>
  )
}

export default Home
