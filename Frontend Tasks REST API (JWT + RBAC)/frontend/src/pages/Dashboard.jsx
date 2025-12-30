import { useEffect, useState } from "react";
import api from "../api/api";
import { useAuth } from "../auth/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", status: "pending" });
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data.data);
  };

  useEffect(() => {
    loadTasks().catch(() => setMsg({ type: "error", text: "Failed to load tasks" }));
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm({ title: "", description: "", status: "pending" });
    setEditingId(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    if (!form.title) return setMsg({ type: "error", text: "Title is required" });

    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, form);
        setMsg({ type: "success", text: "Task updated" });
      } else {
        await api.post("/tasks", form);
        setMsg({ type: "success", text: "Task created" });
      }
      resetForm();
      await loadTasks();
    } catch (err) {
      setMsg({ type: "error", text: err?.response?.data?.message || "Save failed" });
    }
  };

  const editTask = (t) => {
    setEditingId(t._id);
    setForm({ title: t.title, description: t.description || "", status: t.status });
  };

  const removeTask = async (id) => {
    if (!confirm("Delete this task?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      setMsg({ type: "success", text: "Task deleted" });
      await loadTasks();
    } catch (err) {
      setMsg({ type: "error", text: err?.response?.data?.message || "Delete failed" });
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Dashboard</h2>
        <button onClick={logout} className="btn btn-outline-danger">
          Logout
        </button>
      </div>

      <div className="alert alert-info" role="alert">
        Logged in as: <strong>{user?.name}</strong> ({user?.role})
      </div>

      {msg.text && (
        <div className={`alert ${msg.type === "error" ? "alert-danger" : "alert-success"}`} role="alert">
          {msg.text}
        </div>
      )}

      <div className="card mb-4">
        <div className="card-header">
          <h4 className="mb-0">{editingId ? "Edit Task" : "Create Task"}</h4>
        </div>
        <div className="card-body">
          <form onSubmit={submit}>
            <div className="mb-3">
              <label htmlFor="title" className="form-label">Title</label>
              <input
                id="title"
                name="title"
                type="text"
                className="form-control"
                placeholder="Title"
                value={form.title}
                onChange={onChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="description" className="form-label">Description</label>
              <input
                id="description"
                name="description"
                type="text"
                className="form-control"
                placeholder="Description"
                value={form.description}
                onChange={onChange}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="status" className="form-label">Status</label>
              <select
                id="status"
                name="status"
                className="form-select"
                value={form.status}
                onChange={onChange}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                {editingId ? "Update" : "Create"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="btn btn-secondary">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h4 className="mb-0">Tasks</h4>
        </div>
        <div className="card-body">
          {tasks.length === 0 ? (
            <p className="text-muted mb-0">No tasks yet</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Owner</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((t) => (
                    <tr key={t._id}>
                      <td>{t.title}</td>
                      <td>
                        <span className={`badge ${
                          t.status === "done" ? "bg-success" :
                          t.status === "in-progress" ? "bg-warning" :
                          "bg-secondary"
                        }`}>
                          {t.status}
                        </span>
                      </td>
                      <td>{t.owner}</td>
                      <td>
                        <button
                          onClick={() => editTask(t)}
                          className="btn btn-sm btn-outline-primary me-2"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => removeTask(t._id)}
                          className="btn btn-sm btn-outline-danger"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

