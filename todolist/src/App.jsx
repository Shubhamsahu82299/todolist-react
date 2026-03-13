import './App.css'
import toast, { Toaster } from "react-hot-toast";
import { useState, useEffect } from "react";

function App() {

  /* STATE */
  const [todolist, settodolist] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [showAll, setShowAll] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
const [darkMode, setDarkMode] = useState(false);
  /* LOAD LOCALSTORAGE */
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("tasks"));
    if (data) settodolist(data);
  }, []);

  /* SAVE LOCALSTORAGE */
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(todolist));
  }, [todolist]);

  /* ADD TASK */
  const savelist = (e) => {
    e.preventDefault();

    let toname = e.target.toname.value.trim();

    if (!toname) {
      toast.error("Enter valid task");
      return;
    }

    if (todolist.find(t => t.text === toname)) {
      toast.error("Task already exists");
      return;
    }

    settodolist([...todolist, { text: toname, completed: false }]);
    toast.success("Task added");
    e.target.reset();
  };

  /* DELETE */
  const deleteTask = (index) => {
    settodolist(todolist.filter((_, i) => i !== index));
    toast("Task deleted");
  };

  /* COMPLETE TOGGLE */
  const toggleComplete = (index) => {
    let updated = [...todolist];
    updated[index].completed = !updated[index].completed;
    settodolist(updated);
  };

  /* START EDIT (SEARCH SIDE ONLY) */
  const startEdit = (realIndex, text) => {
    setEditingIndex(realIndex);
    setSearch(text);
  };

  /* UPDATE TASK */
  const updateTask = () => {
    if (search.trim() === "") {
      toast.error("Task cannot be empty");
      return;
    }

    let updated = [...todolist];
    updated[editingIndex].text = search;

    settodolist(updated);

    setEditingIndex(null);
    setSearch("");

    toast.success("Task updated");
  };

  /* SORT */
  let sortedList = [...todolist];

  if (sort === "new") {
  sortedList = [...todolist].reverse();
}

if (sort === "old") {
  sortedList = [...todolist];
}
  /* SEARCH FILTER (IMPORTANT FIX: keep real index) */
  let filteredList = sortedList
    .map((task, index) => ({ task, index }))
    .filter(obj =>
      obj.task.text.toLowerCase().includes(search.toLowerCase())
    );

  /* SHOW LIMIT */
  const visibleTasks = showAll ? filteredList : filteredList.slice(0, 5);

  /* COUNTS */
  const total = todolist.length;
  const completed = todolist.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <>
      <Toaster position="top-right" />

     <div className={`main-container ${darkMode ? "dark-main" : ""}`}>
   
        {/* LEFT SIDE */}  
       <div className={`left-container ${darkMode ? "dark" : ""}`}>
        <div className='display lightmood'>  <h1>To Do List</h1> <button onClick={() => setDarkMode(!darkMode)}>
  {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
</button></div>
        

          <form onSubmit={savelist}>
            <input name="toname" placeholder="Enter task..." />
            <button>Add</button>
          </form>


          <div className="outerdiv">
           
          </div>
        </div>

        {/* RIGHT SIDE */}
       <div className={`right-container ${darkMode ? "dark" : ""}`}>

          <div className="right-sub">

            <h1>{editingIndex !== null ? "Edit Task" : "Search"}</h1>

            <input
              className="searchinput"
              placeholder="Search task..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
       
            {editingIndex !== null && (
              <button onClick={updateTask}>Update</button>
            )} 

          <select
  value={sort}
  onChange={(e) => setSort(e.target.value)}
>
  <option value="default">Sort</option>
  <option value="new">Newest First</option>
  <option value="old">Oldest First</option>
</select>
    {filteredList.length > 5 && (
              <button
                className="show-btn"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? "Show Less" : "Show More"}
              </button>
            )}         <div className="outerdiv">
             <ul>
{visibleTasks.map(({ task, index }) => (

    <li
      key={index}
      className={task.completed ? "completetodo" : ""}
    >

      {/* CHECKBOX */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(index)}
      />

      {/* TASK TEXT */}
      <span className="task-text">
        {task.text}
      </span>

      {/* ACTION BUTTONS */}
      <div className="actions">

        {/* EDIT */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            startEdit(index, task.text);
          }}
        >
          ✏️
        </button>

        {/* DELETE */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            deleteTask(index);
          }}
        >
          ❌
        </button>

      </div>

    </li>

  ))}
</ul>
             </div>

          </div>

          {/* STATS */}
          <div className="stats-container">

            <div className="stat-box total">
              <h3>Total</h3>
              <p>{total}</p>
            </div>

            <div className="stat-box pending">
              <h3>Pending</h3>
              <p>{pending}</p>
            </div>

            <div className="stat-box completed">
              <h3>Completed</h3>
              <p>{completed}</p>
            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default App;