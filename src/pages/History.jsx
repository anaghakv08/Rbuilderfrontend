import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import { deleteResumeAPI, getAllResumesAPI } from '../Service/allAPL';

function History() {

  const [userInput, setUserInput] = useState({
    profesionlData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      github: "",
      linkedIn: "",
      portfolio: "",
    },

    educationData: {
      course: "",
      college: "",
      university: "",
      year: "",


    },

    experience: {
      jobRole: "",
      company: "",
      jobLocation: "",
      duration: "",

    },

    skill: [],
    summary: ""
  })


  const getAllResume = async () => {

    const result = await getAllResumesAPI()
    console.log(result);
    setUserInput(result.data)

  }
  console.log(userInput);

  //delete

  const deleteResume=async(id)=>{
    const result =await deleteResumeAPI(id)
    console.log(result);
    getAllResume()  
    
  }
  

  useEffect(() => {
    getAllResume()
  }, [])

  return (
    <>
      <div>
        <h1 className='text-center mt-5'>Download Resume History</h1>
        <Link to={"/"} style={{ marginTop: "50px" }} className='float-end me-5'>BACK</Link>
        <Box component="section" className='container-fluid'>
          <div className='row mt-4'>

            {userInput?.length > 0 ? userInput?.map((item, index) => (
              <div className="col-md-4" key={index}>
                <Paper elevation={3} sx={{ p: 2, textAlign: "center", }} >

                  <div className='d-flex align-item-center justify-content-center'>
                    {/* <h6>Review At <br /> : 1/09/1997, 6:22:25</h6> */}
                    <h6>Resume BUilder : {index + 1} </h6>
                    <button type='button' onClick={()=>deleteResume(item?.id)} className='btn btn-danger'>X</button>
                  </div>
                  <div className='shadow p-3 mt-3'>
                    <h1>{item?.profesionlData.name}</h1>
                    <h4> {item?.profesionlData.jobTitle}</h4>
                    <p><span>{item?.profesionlData.location}</span> | <span>{item?.profesionlData.email}</span> | <span>{item?.profesionlData.phone}</span></p>
                  </div>
                </Paper>
              </div>

            ))
              :
              <h1>No Resume Added</h1>

            }

          </div>


        </Box>

      </div>

    </>
  )
}

export default History