import { useState } from "react"
import './App.css'
import { BrowserRouter, Routes, Route, Link, useNavigate, Outlet } from "react-router-dom"
function App() {
  return (
    <div>
      <BrowserRouter> 
      <Routes> 
        <Route path="/" element= {<Layout />}>
        <Route path="/neet/online-coaching-class11" element = {<Class11Program />} />
        <Route path="/neet/online-coaching-class12" element = {<Class12Program />} /> 
        <Route path="/" element = {<Landing />} /> 
        <Route path="*" element = {<ErrorPage />} /> 
        </Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}   

function Layout(){
  return <div style={{height: "100vh" }}> 
      <Link to ="/">Allen</Link>
      <Link to ="/neet/online-coaching-class11">Claas-11</Link>
      <Link to ="/neet/online-coaching-class12">Class-12</Link> 

      <div style={{height: "90vh"}}>
    <Outlet />  
      </div>
    footer 
  </div>
}

function ErrorPage(){
  return <div>
    sorry page not found
  </div>
}

function Landing(){
  return <div>
    welcome to allen
  </div>
}

function Class11Program(){
  return <div>
    NEET Program for class-11
  </div>
} 

function Class12Program(){  
  const navigate = useNavigate() 
  
  function redirectUser(){
    navigate("/")
  }

  return <div>
    NEET Program for class-12
    <button onClick={redirectUser}>Go back to landing page</button>
  </div>
}

export default App
