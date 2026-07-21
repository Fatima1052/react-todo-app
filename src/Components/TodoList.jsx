import TodoItem from "./TodoItem";

function TodoList({

  filteredTodos,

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

    <section className="todo-card">

      <ul>



{filteredTodos.map((todo) => (

  <TodoItem

    key={todo.id}

    todo={todo}

    todoActions={todoActions}
    editingId={editingId}

    editText={editText}

    setEditText={setEditText}

    editingSubTodoId={editingSubTodoId}

    editSubTodoText={editSubTodoText}

    setEditSubTodoText={setEditSubTodoText}

    editSubTodo={editSubTodo}

    saveSubTodo={saveSubTodo}

    subInput={subInput}

    setSubInput={setSubInput}

  />

))}






      </ul>

    </section>

  );

}

export default TodoList;