import { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'  
import { CiEdit } from "react-icons/ci";
import { MdDeleteForever } from "react-icons/md";


import './App.css'

function App() {

  const [todoList, setTodoList]=useState(()=>{
    const savedTodo=localStorage.getItem("MyTodoList")
    if(savedTodo)
      return JSON.parse(savedTodo)
    else
      return []
  })

  const [taskInput, setTaskInput]=useState('')
  const [taskToEditID, setTaskToEditID]=useState(null)
  const [completeTasksCount, setCompleteTasksCount]=useState(0);

 
  useEffect(()=>{
    localStorage.setItem("MyTodoList",JSON.stringify(todoList))
    
    setCompleteTasksCount(todoList.filter((task)=>task.isFinished).length)
  
  },[todoList])

 
  const addTask=()=>{
    if(!taskInput.trim())
    {
      alert("Enter a task..")
      return
    }
    setTodoList([...todoList,{
      id: crypto.randomUUID(),
      name:taskInput,
      isFinished:false
    }])
    setTaskInput('')
    document.getElementById('taskInput').focus();
  }
  const enterEditMode=(task)=>{
    if(!task)
      return

    setTaskToEditID(task.id)
    setTaskInput(task.name)

  }
  const updateTask=()=>{
    setTodoList(todoList.map((task)=>task.id ==taskToEditID?{...task,name:taskInput} : task))
    setTaskInput('')
    setTaskToEditID(null)
  }
  const toggelCompleteTask=(id)=>{
    setTodoList(todoList.map((task)=>task.id ==id?{...task,isFinished:!task.isFinished}:task))
  }
  const deleteTask=(id)=>{
    setTodoList(todoList.filter((task)=> task.id !== id))
    
  }
  return (
    <div className="d-flex justify-content-center align-items-center bg-dark" style={{ height: '100vh' }}>  
      <div className='m-5 card pt-5 px-5 shadow ' style={{width: "500px"}}>
        <div className='d-flex gap-2'>
          <input
          value={taskInput}
          placeholder='Add a task...'
          onChange={(event)=>setTaskInput(event.target.value)}
          type='text'
          id='taskInput'
          className='form-control w-100'
          />
          {
            taskToEditID !==null && todoList.length?
            <button className='btn btn-success' onClick={updateTask}>Update Task</button>:
            <button className='btn btn-primary' onClick={addTask} >Add Task</button>
          }

        </div>

          <div className='my-4' style={{ maxHeight: "300px", overflowY: "auto" }}>          {
            todoList.map((task)=><div key={task.id} className='d-flex w-100 justify-content-between align-items-center p-2 border rounded'>
              <div className='d-flex gap-1'>
                <input className='form-check-input' checked={task.isFinished} onChange={()=>toggelCompleteTask(task.id)} type="checkbox" />
                {task.isFinished?<del>{task.name}</del>:<sapn style={{wordBreak: "break-word"}}>{task.name}</sapn>}
              </div>
              
              <div className=' d-flex gap-1' >
                <button className='btn btn-primary' onClick={()=>enterEditMode(task)} disabled={task.isFinished} ><CiEdit/></button>
                <button className='btn btn-danger' onClick={()=>deleteTask(task.id)} ><MdDeleteForever /></button>
              </div>
            </div>)
          }
        </div>
        
        <h6 className='text-center p-3'>Completed: {completeTasksCount} | Uncompleted: {todoList.length - completeTasksCount} </h6>
      </div>
    </div>
  )
}

export default App
