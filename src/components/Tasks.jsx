import React from 'react'

const Tasks = () => {

    const taskList = [
        {id:1,name:'a'},
         {id:2,name:'b'},
          {id:3,name:'c'}
    ]
  return (
    <div>
        <ul>
            {
                taskList.map((task)=>(
                    <li key={task.id}>{task.name}</li>
                ))
            }
        </ul>

        <ul>
            {
                taskList.map((task)=>{
                    const isEven = task.id%2===0

                    return <li
                     key={task.id}
                     style={{color:isEven? 'blue':'green'}}
                     >{task.name}</li>
                })
            }
        </ul>
    </div>
  )
}

export default Tasks