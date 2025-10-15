import BASEURL from "./serverURL"
import commonAPI from "./commonAPI"
//1. add resume -POST-steps component


export const addResumeAPI = async(reqBody) => {
    return await commonAPI("POST",`${BASEURL}/all-resumes`,reqBody)
}
//2. get resume

export const getResumeAPI=async(id)=>{
    return await commonAPI("GET",`${BASEURL}/all-resumes/${id}`,{})  //path parameter
}
//3. update resume
 
export const updateResumeAPI=async(id,reqBody)=>{
    return await commonAPI("PUT",`${BASEURL}/all-resumes/${id}`,reqBody)  
}

//get all resumes for

export const getAllResumesAPI=async()=>{
    return await commonAPI("GET",`${BASEURL}/all-resumes`)
}



//4. delete resume

export const deleteResumeAPI=async(id)=>{
    return await commonAPI("DELETE",`${BASEURL}/all-resumes/${id}`)
}
