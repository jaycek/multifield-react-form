import '../styles/Greeting.css'

const Greeting=({text})=>{
    return(
        <>
        <h2>Good  {text}</h2>
        <img src="/sun.png" alt="Sun image" />
        </>
    )
}

export default Greeting