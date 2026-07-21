function TodoItem({

  todo,

  todoActions,

  editingId,

  editText,

  setEditText,

  editingSubTodoId,

  editSubTodoText,

  setEditSubTodoText,

  editSubTodo,

  saveSubTodo,

  subInput,

  setSubInput,

}) {

  return (

    <li
      className={todo.completed ? "todo-item completed" : "todo-item"}
    >

      <div className="todo-content">

        <label>

          <input
            type="checkbox"
            checked={todo.completed}
        onChange={() => todoActions.toggleTodo(todo.id)}
          />

          <span className="checkmark"></span>

        </label>

        {editingId === todo.id ? (

          <input
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

        ) : (

          <span className="todo-text">
            {todo.text}
          </span>

        )}

        <button
          className="subtodo-btn"
         onClick={() => todoActions.toggleSubInput(todo.id)}
        >
          {todo.showSubInput ? "✖" : "+"}
        </button>

       <button
  className="edit-btn"
  onClick={() =>
    editingId === todo.id
      ? todoActions.saveTodo(todo.id)
      : todoActions.editTodo(todo.id, todo.text)
  }
>
  {editingId === todo.id ? "💾" : "✏️"}
</button>

        <button
          className="delete-btn"
         onClick={() => todoActions.deleteTodo(todo.id)}
        >
          🗑
        </button>

      </div>

      {todo.showSubInput && (

        <div className="subtodo-input">

          <input
            type="text"
            placeholder="Create a new subtodo..."
            value={subInput}
            onChange={(e) => setSubInput(e.target.value)}
           onKeyDown={(e) => todoActions.addSubTodo(e, todo.id)}
          />

        </div>

      )}

      {todo.subTodos.map((subTodo) => (

        <div
          key={subTodo.id}
          className={
            subTodo.completed
              ? "subtodo-item completed"
              : "subtodo-item"
          }
        >

          <label>

            <input
              type="checkbox"
              checked={subTodo.completed}
              onChange={() =>
               todoActions.toggleSubTodo(todo.id, subTodo.id)
              }
            />

            <span className="checkmark"></span>

          </label>

          {editingSubTodoId === subTodo.id ? (

            <input
              className="edit-input"
              value={editSubTodoText}
              onChange={(e) =>
                setEditSubTodoText(e.target.value)
              }
            />

          ) : (

            <span className="todo-text">
              {subTodo.text}
            </span>

          )}

          <button
            className="edit-btn"
           onClick={() =>
  editingSubTodoId === subTodo.id
    ? saveSubTodo(todo.id, subTodo.id)
    : editSubTodo(subTodo.id, subTodo.text)
}
          >
            {editingSubTodoId === subTodo.id ? "💾" : "✏️"}
          </button>

          <button
            className="delete-btn"
            onClick={() =>
             todoActions.deleteSubTodo(todo.id, subTodo.id)
            }
          >
            🗑
          </button>

        </div>

      ))}

    </li>

  );

}

export default TodoItem;