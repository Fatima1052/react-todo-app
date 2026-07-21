function Footer({

  todos,

  filter,

  setFilter,

  clearCompleted,

}) {

  return (

    <div className="footer">

      <p className="items-left">

        {todos.filter((todo) => !todo.completed).length} items left

      </p>

      <div className="filters">

        <button
          className={filter === "All" ? "active" : ""}
          onClick={() => setFilter("All")}
        >
          All
        </button>

        <button
          className={filter === "Active" ? "active" : ""}
          onClick={() => setFilter("Active")}
        >
          Active
        </button>

        <button
          className={filter === "Completed" ? "active" : ""}
          onClick={() => setFilter("Completed")}
        >
          Completed
        </button>

      </div>

      <button
        className="clear-btn"
        onClick={clearCompleted}
      >
        Clear Completed
      </button>

    </div>

  );

}

export default Footer;