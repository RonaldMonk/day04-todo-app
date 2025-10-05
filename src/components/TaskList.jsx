export default function TaskList({taskArray, deleteTask}) {
  return (
    <div>{taskArray.map((task, index)=>{
      return (
        <h3 className="task" key={index}>
          {index+1}. {task}
          <button className="delete-icon" onClick={()=>{deleteTask(index)}}>x</button>
        </h3>
      )
    })}</div>
  )
}

