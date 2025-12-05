 import Greeting from "./components/Greeting"
import Profile from "./components/Profile"
import Welcome from "./components/Welcome"
import boyImage from './assets/boy.jpg'
import girlImage from './assets/girl.avif'
import ProfileList from "./components/ProfileList"
import Tasks from "./components/Tasks"
import Events from "./components/Events"
import Counter from "./components/Counter"
import Users from "./components/Users"
import SimpleForm from "./components/SimpleForm"
import MultiFieldForm from "./components/MultiFieldForm"
function App(){

  const person1={
    name:"Mr Henry",
    img:"https://thumbs.dreamstime.com/b/dad-daughter-home-portrait-handsome-father-his-cute-hugging-looking-camera-smiling-sitting-sofa-72558920.jpg",
    phone:"+1 22345555",
    email:"henry@gmail.com"

  }

  const person2 ={
     name:"Master Henry",
    img:boyImage,
    phone:"+1 22345555",
    email:"boy@gmail.com"
    
  }

  const person3={
    name:"Mrs Henry",
    img:girlImage,
    phone:"+1 22345555",
    email:"girl@gmail.com"
  }


  return(
      <>
      {/* <Greeting text="Kottayam"/>
      <Greeting text="RIT"/>
      <Greeting text="India"/>
        <h1 style={{color:'yellow',backgroundColor:'black'}}>Welcome to React Day 1</h1>
       */}
      {/* <Welcome /> */}
      {/* <Profile person={person1}/>
      <Profile person={person2}/>
       <Profile person={person3}/> */}

      {/* <ProfileList /> */}
        {/* <Tasks /> */}
        {/* <Events /> */}
        {/* <Counter size={3}/> */}
        {/* <Users /> */}
         {/* <h1 class="text-3xl font-bold underline text-">
            Hello world!
          </h1> */}
          {/* <SimpleForm /> */}
          <MultiFieldForm />
   </>  
  )
}

export default App