import React from 'react'
import { useState } from 'react'

const SimpleForm = () => {
    const [name,setName] = useState("")
    const [email,setEmail] =useState("")

    const handleSubmit = (e)=>{
        e.preventDefault()
        console.log("Name: ", name)
        console.log("Email: ",email )
        alert("Form submitted")
    }

  return (
    <div className='flex flex-col border-2 border-amber-400 rounded shadow-blue-400 text-center w-100'>
        <h2>Simple react Form</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="">Name:</label>
                <input 
                type="text"
                value={name}
                onChange={(e)=>{
                    setName(e.target.value)
                }}
                />
            </div>
             <div className='mt-2'>
                <label htmlFor="">Email:</label>
                <input 
                type="email"
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                />
            </div>
            <button className='mt-2' type="submit">Submit</button>
        </form>

    </div>
  )
}

export default SimpleForm