import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./Dashboard.css";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const [theme, setTheme] = useState("light");
  const [editingId, setEditingId] = useState(null);

  const [toast, setToast] = useState({ message: "", type: "" });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3000);
  };

  // 📊 Progress
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === "Completed").length;
  const pendingTasks = tasks.filter(task => task.status === "Pending").length;

  const progressPercent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.className = savedTheme;
    }
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks/get-tasks",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setTasks(res.data);
    } catch (err) {
      showToast("❌ Error fetching tasks", "error");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/tasks/update-task/${editingId}`,
          form,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        showToast("✏️ Task updated!", "success");
        setEditingId(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/tasks/add-task",
          form,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        showToast("✅ Task added!", "success");
      }

      setForm({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
      });

      fetchTasks();
    } catch (err) {
      showToast("❌ Error saving task", "error");
    }
  };

  const editTask = (task) => {
    setForm({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
    });
    setEditingId(task._id);
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/tasks/delete-task/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      showToast("🗑️ Task deleted!", "success");
      fetchTasks();
    } catch (err) {
      showToast("❌ Error deleting task", "error");
    }
  };

  const completeTask = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/update-task/${id}`,
        { status: "Completed" },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      showToast("✅ Task completed!", "success");
      fetchTasks();
    } catch (err) {
      showToast("❌ Error updating task", "error");
    }
  };

  // 🔁 NEW UNDO FUNCTION
  const undoTask = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/update-task/${id}`,
        { status: "Pending" },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      showToast("↩️ Task marked as Pending!", "success");
      fetchTasks();
    } catch (err) {
      showToast("❌ Error updating task", "error");
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.body.className = newTheme;
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-card">

          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>

          <h1>My Tasks</h1>

          <div className="progress-box">
            <p>Total: {totalTasks}</p>
            <p>Completed: {completedTasks}</p>
            <p>Pending: {pendingTasks}</p>

            <p className="progress-text">
              Progress: {completedTasks} / {totalTasks} ({progressPercent}%)
            </p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          <form onSubmit={addTask} className="task-form">
            <input
              placeholder="Task title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            />

            <button type="submit">
              {editingId ? "Update Task" : "Add Task"}
            </button>
          </form>

          <div className="filters">
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              <option value="All">All Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="task-list">
            {tasks
              .filter((task) =>
                task.title.toLowerCase().includes(search.toLowerCase())
              )
              .filter((task) =>
                filterPriority === "All"
                  ? true
                  : task.priority === filterPriority
              )
              .filter((task) =>
                filterStatus === "All"
                  ? true
                  : task.status === filterStatus
              )
              .map((task) => (
                <div key={task._id} className="task-card">
                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>

                    {task.dueDate && (
                      <p className="due-date">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}

                    <span className={`priority ${task.priority}`}>
                      {task.priority}
                    </span>
                    <span className={`status ${task.status}`}>
                      {task.status}
                    </span>
                  </div>

                  <div className="task-actions">
                    {task.status === "Pending" ? (
                      <button onClick={() => completeTask(task._id)}>
                        Complete
                      </button>
                    ) : (
                      <button
                        className="undo-btn"
                        onClick={() => undoTask(task._id)}
                      >
                        Undo
                      </button>
                    )}

                    <button onClick={() => editTask(task)}>Edit</button>

                    <button onClick={() => deleteTask(task._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
          </div>

        </div>
      </div>

      {toast.message && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </>
  );
};

export default Dashboard;