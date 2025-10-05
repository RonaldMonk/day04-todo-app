export default function TaskField({ onSubmitAction, onChangeAction, taskValue }) {
  return (
    <div>
      <form className="form-container" onSubmit={onSubmitAction}>
        <label>Task</label>
        <input type="text" onChange={onChangeAction} value={taskValue} />
        <button type="submit" className="submit-btn">
          Save Task
        </button>
      </form>
    </div>
  );
}
 