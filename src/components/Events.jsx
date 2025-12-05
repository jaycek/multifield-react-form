import React from 'react'

const Events = () => {
    const handleClick = (event)=>{
        console.log("You clicked me")
        console.log(event.target.textContent)
    }

    const handleSubmit = (e)=>{
        e.preventDefault()
        alert("Form submitted")
    }
  return (
    <div>
        <button onClick={handleClick}>Click Me</button>
        <button onClick={()=>{
            alert('Hellooo')}
            }>Alert Me</button>


        <form onSubmit={handleSubmit}>
            <input 
            type="text" 
            placeholder='Enter your text'
            onChange={(e)=>{
                console.log(e.target.value)
            }}
            />
            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Events