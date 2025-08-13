import { useState, useEffect } from "react";
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Header from "./components/Header";
import "./index.css";
import Tasks from "./components/Tasks";
import AddTasks from "./components/AddTasks";
import Footer from "./components/Footer";
import About from "./components/About";



const App = () => {
  const [showAddTask, setShowAddTask] = useState(false);
  const [tasks, setTask] = useState([]);

  useEffect(() => {
  const getTasks = async ()=> {
    const tasksFromServer = await fetchTasks(); 
setTask (tasksFromServer); 
  }
  getTasks();
 
  }, []);

  // Fetch Tasks
  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5001/tasks");
    const data = await res.json();
    return data;
  };
// Fetch task
  const fetchTask = async (id) => {
    const res = await fetch(`http://localhost:5001/tasks/${id}`);
    const data = await res.json();
    return data;
  };

  //Add Tasks
  const addTask = async (task) => {

    const res = await fetch("http://localhost:5001/tasks", {
      method: "POST",
      headers: {
        'Content-type' : 'application/json'
      },
      body : JSON.stringify(task), 
    })
    const data = await res.json()

    setTask([...tasks, data])

    // const id = Math.floor(Math.random() * 10000) + 1;
    // const newTask = { id, ...task };
    // setTask([...tasks, newTask]);
  };

  // Add and close button change
  const onAddButton = () => {
    setShowAddTask(!showAddTask);
  };

  //delete tasks
  const deleteTask = async (id) => {
    await fetch(`http://localhost:5001/tasks/${id}`, {
      method: "DELETE",
    }) 

    setTask(tasks.filter((task) => task.id !== id));
  };

  //Toggle reminder
  const toggleReminder = async (id) => {
      const taskToToggle = await fetchTask(id)
      const updatedTask = {...taskToToggle, reminder : !taskToToggle.reminder } 
      const res = await fetch(`http://localhost:5001/tasks/${id}`, {
      method: 'PUT',
      headers:  {
        'Content-type' : 'application/json'
      },
      body : JSON.stringify(updatedTask),
    }) 

    const data = await res.json()

    setTask(


      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              reminder: data.reminder,
            }
          : task
      )
    );
  };

  return (

    <Router>
    <div className="container">
      <Header
        title="Task Tracker"
        onAddButton={onAddButton}
        showAdd={showAddTask}
      />
     
     <Routes>
       <Route path= "/"  element = {
        <>
         {showAddTask && <AddTasks onAdd={addTask} />}
      {tasks.length > 0 ? (
        <Tasks tasks={tasks} onDelete={deleteTask} onToggle={toggleReminder} />
      ) : (
        <h1>No Tasks to show</h1>
      )}  
        </>
       
       }/>
       <Route path="/about" element={<About/>}/>
     </Routes>
      <Footer />
    </div>
    </Router>
  );
};

export default App;
