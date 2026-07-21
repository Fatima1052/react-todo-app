import Header from "./Components/Header";
import TodoInput from "./Components/TodoInput";
import TodoList from "./Components/TodoList";
import Footer from "./Components/Footer";
import { useState } from "react";
import "./App.css";

function App() {
 
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Complete online JavaScript course",
      completed: false,
      showSubInput: false,
        subTodos:[]
    },
    {
      id: 2,
      text: "Jog around the park 3x",
      completed: false,
      showSubInput: false,
        subTodos:[]
    },
    {
      id: 3,
      text: "10 minutes meditation",
      completed: false,
      showSubInput: false,
        subTodos:[]
    },
    {
      id: 4,
      text: "Read for 1 hour",
      completed: false,
      showSubInput: false,
        subTodos:[]
    },
    {
      id: 5,
      text: "Pick up groceries",
      completed: false,
      showSubInput: false,
        subTodos:[]
    },
    {
      id: 6,
      text: "Complete Todo App on Frontend Mentor",
      completed: false,
      showSubInput: false,
        subTodos:[]
    },
  ]);


  


  const [input, setInput] = useState("");

const [subInput, setSubInput] = useState("");

const [editingId, setEditingId] = useState(null);

const [editText, setEditText] = useState("");

const [editingSubTodoId, setEditingSubTodoId] = useState(null);

const [editSubTodoText, setEditSubTodoText] = useState("");

const [theme, setTheme] = useState("dark");
 
function addTodo(e) {

  if (e.key === "Enter" && input.trim() !== "") {

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      showSubInput: false,
      subTodos: [],
    };

    setTodos([...todos, newTodo]);

    setInput("");

  }

}


function toggleTodo(id) {

  const updatedTodos = todos.map((todo) => {

    if (todo.id === id) {

      const newStatus = !todo.completed;

return {

  ...todo,

  completed: newStatus,

  subTodos: todo.subTodos.map((subTodo) => ({

      ...subTodo,

      completed: newStatus,

  })),

};

    }

    return todo;

  });

  setTodos(updatedTodos);

}





function toggleSubTodo(parentId, subTodoId) {

  const updatedTodos = todos.map((todo) => {

    if (todo.id === parentId) {

      const updatedSubTodos = todo.subTodos.map((subTodo) => {

        if (subTodo.id === subTodoId) {

          return {

            ...subTodo,

            completed: !subTodo.completed,

          };

        }

        return subTodo;

      });

      const allCompleted = updatedSubTodos.every(
        (subTodo) => subTodo.completed
      );

      return {

        ...todo,

        subTodos: updatedSubTodos,

        completed: allCompleted,

      };

    }

    return todo;

  });

  setTodos(updatedTodos);

}







 const [filter, setFilter] = useState("All");

 let filteredTodos;

if (filter === "Active") {

  filteredTodos = todos.filter((todo) => !todo.completed);

} else if (filter === "Completed") {

  filteredTodos = todos.filter((todo) => todo.completed);

} else {

  filteredTodos = todos;

}

function clearCompleted() {

  const activeTodos = todos.filter((todo) => !todo.completed);

  setTodos(activeTodos);

}


function deleteTodo(id) {

  const updatedTodos = todos.filter((todo) => todo.id !== id);

  setTodos(updatedTodos);

}


function deleteSubTodo(parentId, subTodoId) {

  const updatedTodos = todos.map((todo) => {

    if (todo.id === parentId) {

      return {

        ...todo,

        subTodos: todo.subTodos.filter(
          (subTodo) => subTodo.id !== subTodoId
        ),

      };

    }

    return todo;

  });

  setTodos(updatedTodos);

}

function editTodo(id, text) {

  setEditingId(id);

  setEditText(text);

}


function saveTodo(id) {

  const updatedTodos = todos.map((todo) => {

    if (todo.id === id) {

      return {

        ...todo,

        text: editText,

      };

    }

    return todo;

  });

  setTodos(updatedTodos);

  setEditingId(null);

  setEditText("");

}



function editSubTodo(subTodoId, text) {

  setEditingSubTodoId(subTodoId);

  setEditSubTodoText(text);

}





function saveSubTodo(parentId, subTodoId) {

  const updatedTodos = todos.map((todo) => {

    if (todo.id === parentId) {

      return {

        ...todo,

        subTodos: todo.subTodos.map((subTodo) => {

          if (subTodo.id === subTodoId) {

            return {

              ...subTodo,

              text: editSubTodoText,

            };

          }

          return subTodo;

        }),

      };

    }

    return todo;

  });

  setTodos(updatedTodos);

  setEditingSubTodoId(null);

  setEditSubTodoText("");

}


function toggleSubInput(id) {

  const updatedTodos = todos.map((todo) => {

    if (todo.id === id) {

      return {

        ...todo,

        showSubInput: !todo.showSubInput,

      };

    }

    return todo;

  });

  setTodos(updatedTodos);

}




function addSubTodo(e, parentId) {

  if (e.key !== "Enter" || subInput.trim() === "") {
    return;
  }

  const updatedTodos = todos.map((todo) => {

    if (todo.id === parentId) {

      return {
        ...todo,

        subTodos: [
          ...todo.subTodos,
          {
            id: Date.now(),
            text: subInput,
            completed: false,
          },
        ],

        showSubInput: false,
      };

    }

    return todo;

  });

  setTodos(updatedTodos);

  setSubInput("");

}


const todoActions = {
  toggleTodo,
  toggleSubTodo,
  toggleSubInput,
  addSubTodo,
  deleteTodo,
  deleteSubTodo,
  editTodo,
  saveTodo
};



return (
  <div className={theme}>

    <Header
      theme={theme}
      setTheme={setTheme}
    />

    <main className="content">

      <TodoInput
        input={input}
        setInput={setInput}
        addTodo={addTodo}
      />

      <TodoList
        filteredTodos={filteredTodos}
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

      <Footer
        todos={todos}
        filter={filter}
        setFilter={setFilter}
        clearCompleted={clearCompleted}
      />

      <p className="drag-text">
        Drag and drop to reorder list
      </p>

    </main>

  </div>
);




}

export default App;