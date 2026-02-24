import React, { useEffect } from "react";

const HomePage = ()=>{
  useEffect(()=>{
    const testServer = async ()=>{
      const response = await fetch('http://localhost:3000/api/v1/test',{
        method:'GET'
      })

      const data = await response.json()
      console.log(data)
    }

    testServer()
  },[])
  return (
    <div>Hellow world </div>
  )
}

export default HomePage