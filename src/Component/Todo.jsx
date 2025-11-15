import React from "react";
export const Todo = (props) => {
  let { allTask, setAllTask, setEditText, editText, setEditIndex, editIndex, filter } = props;

  const onHandleRemove = (index) => {
  const updated = [...allTask];
  updated[index].deleted = true; 
  setAllTask(updated);
};

  const onHandleLine = (index) => {
    const res = [...allTask];
    res[index].status = !res[index].status;
    setAllTask(res);
  };

  const onEdit = (index) => {
    const temp = allTask[index];
    setEditText(temp.text);
    setEditIndex(index);
  };

  const filteredTaks = allTask.filter((task) => {
    if(filter === "completed") return task.status && !task.deleted
    if(filter === "trash") return task.deleted
    return !task.deleted
  })  

  return (
    
    <>
      <div className="todos">
        
       {filteredTaks.map((data, index) => {
          return (
            <div className="todo">
              <div className="left">
                
                <input
                  type="checkbox"
                  checked={data.status}
                  onChange={() => onHandleLine(index)}
                />

                <p
                  key={index}
                  style={{
                    textDecoration: data.status ? "line-through" : "none",
                    color: data.status ? "grey" : "black",
                  }}
                >
                  {data.text}
                </p>
              </div>

              <div className="right">
                <i onClick={() => onEdit(index)} class="far fa-edit"></i>
                <i
                  onClick={() => onHandleRemove(index)}
                  className="fas fa-times"
                ></i>
              </div>
            </div>
          );
        })}
      </div>
     
    </>
  );
};
