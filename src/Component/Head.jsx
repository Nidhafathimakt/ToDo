import React, { useState } from "react";


export const Head = (props) => {
  let { allTask, setAllTask, setEditText, editText, setEditIndex, editIndex, setFilter } = props;
  
  const [current, setCurrent] = useState("");


  const onHandleChange = (e) => {
    setCurrent(e.target.value);
  };

  const onHandleSubmit = (e) => {
    setAllTask([...allTask, { text: current, status: false}]);
    setCurrent("");
  };

  const onEditChange = (e) => {
    setEditText(e.target.value);
  };

  const onEditSave = () => {
    const updatedTasks = allTask.map((task, index) =>
      index === editIndex ? { ...task, text: editText } : task
    );
    setAllTask(updatedTasks);
    setEditText("");
    setEditIndex(null);
  };
const all = () => {
  setFilter("all")
}
const completed = () =>{
  setFilter("completed")
}

const trash = () => {
  setFilter("trash")
}
  return (
    <>
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>
      <div className="subHeading">
        <br />
        <h2>Plan It. Do It. Done. 🎯</h2>
      </div>

      <div className="task-btn">
        
        <button onClick={all}>All</button>
        <button onClick={completed}>Completed</button>
        <button onClick={trash}>Trash</button>
      </div>

      <div className="input">
        <input
          value={current}
          onChange={onHandleChange}
          type="text"
          placeholder="🖊️ Add item..."
        />
        <i onClick={onHandleSubmit} className="fas fa-plus"></i>
      </div>

      {editIndex !== null && (
        <div className="input">
          <input
            value={editText}
            onChange={onEditChange}
            type="text"
            placeholder="🖊️ Edit item..."
          />
          <i onClick={onEditSave} className="fas fa-save"></i>
        </div>
      )}

    </>
  );
};
