function Header({ theme, setTheme }) {

  return (

    <header>

      <div className="container">

        <div className="top-bar">

          <h1>TODO</h1>

          <button
            className="theme-btn"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

        </div>

      </div>

    </header>

  );

}

export default Header;