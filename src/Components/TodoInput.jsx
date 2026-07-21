function TodoInput({

  input,

  setInput,

  addTodo,

}) {

  return (

    <div className="input-container">

      <div className="input-box">

        <div className="circle"></div>

        <input

          type="text"

          placeholder="Create a new todo..."

          value={input}

          onChange={(e)=>setInput(e.target.value)}

          onKeyDown={addTodo}

        />

      </div>

    </div>

  );

}

export default TodoInput;