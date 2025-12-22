import React, { useState } from "react";

export const Head = ({
  allTask,
  setAllTask,
  editText,
  setEditText,
  editIndex,
  setEditIndex,
  setFilter
}) => {
  const [current, setCurrent] = useState("");

  const onHandleChange = (e) => {
    setCurrent(e.target.value);
  };

  const onHandleSubmit = () => {
    if (!current.trim()) return;

    setAllTask([
      ...allTask,
      {
        id: Date.now(),
        text: current,
        status: false,
        deleted: false
      }
    ]);

    setCurrent("");
  };

  const onEditChange = (e) => {
    setEditText(e.target.value);
  };

  const onEditSave = () => {
    setAllTask(allTask.map(task =>
      task.id === editIndex
        ? { ...task, text: editText, status: false } // Status false can check and uncheck
        : task
    ));

    setEditText("");
    setEditIndex(null);
  };

  return (
    <>
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>

      <div className="subHeading">
        <h2>Plan It. Do It. Done. 🎯</h2>
      </div>
      <button className="all-btn" onClick={() => setFilter("all")}>All Tasks</button> 
      <div className="task-btn">
        
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("not_completed")}>Not completed</button>
        <button onClick={() => setFilter("trash")}>Trash</button>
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
