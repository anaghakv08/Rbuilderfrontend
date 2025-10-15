import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <>
      <section style={{
        width: "100%", overflow: "hidden", height: "450px", backgroundImage: "url('https://img.freepik.com/free-photo/resume-new-business-launch-plan-concept_53876-120959.jpg?semt=ais_incoming&w=740&q=80')",
        backgroundAttachment: "fixed", backgroundSize: "cover"
      }}>
        <div className='row pt-5'>
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 border py-5 rounded  my-5 text-center" style={{ backgroundColor: "white" }}>
            <h2>Designed to get hired.</h2>
            <h4>Your skills,your story,your next job - all in one.</h4>
            <Link to={"/resume"}><button className='btn btn-primary'>Make Your Resume</button></Link>
          </div>
          <div className="col-12 col-md-4"></div>
        </div>
      </section>

      {/* Tools */}

      <section>
        <h1 className='text-center p-5 ' style={{fontSize:"35px",fontWeight:"bold"}}>Tools</h1>
        <div className="row align-items-center">
          <div className="col-12 col-md-6 p-5">
            <h4 className='fs-2'>Resume</h4>
            <p className='fs-4'>Create unlimited new resumes and easily edit them afterwards.</p>
            <h4 className='fs-2 '>Cover letters</h4>
            <p className='fs-4'>Easily writw proffesional cover letters.</p>
            <h4 className='fs-2 '>Jobs</h4>
            <p className='fs-4'>Automatically receive new and relevent job posting.</p>
            <h4 className='fs-2 '>Applications</h4>
            <p className='fs-4'>Effortlessly manage and tarck your job applications in an organized manner.</p>
          </div>
          <div className="col-12 col-md-6">
            <img src="https://market-resized.envatousercontent.com/previews/files/74288494/info_resume_banner.jpg?w=590&h=590&cf_fit=crop&crop=top&format=auto&q=85&s=fce6132f96b6ce9e4b079308a18163babc8b984063a33a00a4f33e9c4290efa7" alt="tools-img" className='w-75 ms-5' />
          </div>
        </div>
      </section>



      <section style={{
        width: "100%", overflow: "hidden", height: "450px", backgroundImage: "url('https://img.freepik.com/free-photo/startup-hr-worker-identifying-right-candidates-job-opening-reviewing-resume_482257-125564.jpg?semt=ais_incoming&w=740&q=80')",
        backgroundAttachment: "fixed", backgroundSize: "cover"
      }}>

      </section>


      <section>
        <h1 className='p-5 text-center' style={{ fontSize: "35px", fontWeight: "bold" }}>Testimony</h1>
        <div className="row">
          <div className="col-12 col-md-6 p-5">
            <h3 style={{ fontSize: "30px", fontWeight: "bold" }}>Trusted by professionals worldwide.</h3>
            <p className='mt-4' style={{ fontSize: "20px", fontWeight: "bolder" }}>
              At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.

            </p>
            <p style={{ fontSize: "20px", fontWeight: "bolder" }}>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>

            <p style={{ fontSize: "20px", fontWeight: "bolder" }}>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className="col-12 col-md-6">
            <div className="row mb-2 mt-5">
              <div className="col-3">
                <img className='w-100' src="https://0.soompi.io/wp-content/uploads/2022/01/26001659/Choi-Woo-Shik-2.jpg" style={{ height: "150px" }} alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0sOszIdaY3mHup8EVBhcNWTBbLa6iSINrWw&s" style={{ height: "150px" }} alt="" />

              </div>
              <div className="col-3">
                <img className='w-100' style={{ height: "150px" }} src="https://rukminim2.flixcart.com/image/300/300/xif0q/poster/r/q/9/medium-butcute15491-cha-eun-woo-south-korean-actor-matte-finish-original-imagksxfv3jrgdey.jpeg" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' style={{ height: "150px" }} src="https://i.pinimg.com/originals/96/fc/f6/96fcf630d995d3af6e6c71668517e6d8.jpg" alt="" />

              </div>
            </div>
            <div className="row mb-2 mt-5">
              <div className="col-3">
                <img className='w-100' style={{ height: "150px" }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQXnwJfJ4oTkWS_AhKxh15gnOzOZ8xxMCYdA&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' style={{ height: "150px" }} src="https://t4.ftcdn.net/jpg/03/78/43/25/360_F_378432516_6IlKiCLDAqSCGcfc6o8VqWhND51XqfFm.jpg" alt="" />

              </div>
              <div className="col-3">
                <img className='w-100' style={{ height: "150px" }} src="https://www.shutterstock.com/image-photo/passport-photo-portrait-woman-on-260nw-2438031869.jpg" alt="" />

              </div>
              <div className="col-3">
                <img className='w-100' style={{ width: "150px", height: "150px" }} src="https://cdn.koreatraveleasy.com/wp-content/uploads/2020/04/24162747/time-on-me-studio-customer-photo1-442x590.jpg" alt="" />

              </div>
            </div>
            <div className="row mb-2 mt-5">
              <div className="col-3">
                <img className='w-100' style={{ height: "150px" }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyZbUxvG6ISQX0s1HvubNKRaC438mlwBkH-Q&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' style={{ height: "150px" }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLc3s223di0IW1gNGq5snwpTOVoGXBijEAqdVn6X5TLl4ETKA4ghzwTpuuU3P2SrfDFtg&usqp=CAU" alt="" />

              </div>
              <div className="col-3">
                <img className='w-100' style={{ height: "150px" }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRD8HFsUyyQ9Oc_x869uxo7QrKs4r15cXdeA&s" alt="" />

              </div>
              <div className="col-3">
                <img className='w-100' style={{ height: "150px" }} src="https://i.pinimg.com/236x/56/de/61/56de61c0f02a2ea63c1da7a9bc155b7c.jpg" alt="" />

              </div>
            </div>
          </div>
        </div>

      </section>
    </>
  )
}

export default LandingPage
