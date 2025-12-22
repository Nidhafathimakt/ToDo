import React from "react";

export const Todo = ({
  allTask,
  setAllTask,
  setEditText,
  setEditIndex,
  filter
}) => {

  const onHandleRemove = (id) => {
    setAllTask(allTask.map(task =>
      task.id === id ? { ...task, deleted: true } : task
    ));
  };

  const onHandleLine = (id) => {
    setAllTask(allTask.map(task =>
      task.id === id ? { ...task, status: !task.status } : task
    ));
  };

  const onEdit = (task) => {
    if (task.status || task.deleted) return;
    setEditText(task.text);
    setEditIndex(task.id);
  };

  const filteredTasks = allTask.filter(task => {
    if (filter === "completed") return task.status && !task.deleted;
    if (filter === "trash") return task.deleted;
    if(filter === "not_completed") return !task.status && !task.deleted;
    return !task.deleted
  });

  return (
    <div className="todos">
      {filteredTasks.map(task => (
        <div className="todo" key={task.id}>
          <div className="left">
            <input
              type="checkbox"
              checked={task.status}
              disabled={task.deleted}
              onChange={() => onHandleLine(task.id)}
            />

            <p
              style={{
                textDecoration: task.status ? "line-through" : "none",
                color: task.status ? "grey" : "black"
              }}
            >
              {task.text}
            </p>
          </div>

          <div className="right">
            {!task.status && !task.deleted && (
              <i
                onClick={() => onEdit(task)}
                className="far fa-edit"
              ></i>
            )}

            <i
              onClick={() => onHandleRemove(task.id)}
              className="fas fa-times"
            ></i>
          </div>
        </div>
      ))}
    </div>
  );
};
