import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import TaskField from "./components/TaskField";
import TaskList from "./components/TaskList";

export default function App() {
  const [task, setTask] = useState("");
  // 1. Create a state variable taskArray to store the list. ⬇️
  const [taskArray, setTaskArray] = useState([]);

  const submitTask = (e) => {
    // 2. Prevent browser refreshing
    e.preventDefault();
    // 3. When button clicked, we should add a new task into the list. (Don't forget spread operator and push)
    setTaskArray([...taskArray, task]);
    setTask("");
  };

  const handleUserInput = (event) => {
    setTask(event.target.value);
  };

  const deleteTask = (indexOfCurrentTask) => {
// Make a copy of the array
    const newArray = [...taskArray];
    newArray.splice(indexOfCurrentTask, 1);
    setTaskArray(newArray)
  }
  useEffect(() => {
    console.log(taskArray);
  }, [taskArray]);

  return (
    <div className="app-container">
      <Header userName="Ronald" />
      <TaskField
        onSubmitAction={submitTask}
        onChangeAction={handleUserInput}
        taskV alue={task}
      />
      <TaskList taskArray={taskArray} deleteTask={deleteTask}/>
    </div>
  );
}

  
 