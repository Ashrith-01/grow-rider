import React, { useState, useEffect } from "react";
import { api } from "../api";
import { C } from "../constants";
import socket from "../socket";

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      const data = await api.getTasks();
      setTasks(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchTasks();

    const onCreated = (task) => setTasks((p) => [...p, task]);
    const onUpdated = (task) => setTasks((p) => p.map((t) => (t._id === task._id ? task : t)));

    socket.on("taskCreated", onCreated);
    socket.on("taskUpdated", onUpdated);

    return () => {
      socket.off("taskCreated", onCreated);
      socket.off("taskUpdated", onUpdated);
    };
  }, []);

  const create = async () => {
    if (!title.trim()) return;
    setLoading(true);
    try {
      const newTask = await api.createTask({ title });
      setTasks((p) => [...p, newTask]);
      setTitle("");
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (task) => {
    const next = task.status === "todo" ? "in-progress" : task.status === "in-progress" ? "done" : "todo";
    try {
      const updated = await api.updateTask(task._id, { status: next });
      setTasks((p) => p.map((t) => (t._id === task._id ? updated : t)));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div style={{ marginTop: 24 }}>
      <h3>Manage Tasks (admin)</h3>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task title"
          style={{ flex:1, padding:8, borderRadius:6, border:`1px solid ${C.border}` }}
        />
        <button
          onClick={create}
          disabled={loading}
          style={{ padding:"8px 16px", borderRadius:6, background:C.blue, color:"#fff", border:"none" }}
        >
          {loading ? "..." : "Add"}
        </button>
      </div>
      <ul>
        {tasks.map((t) => (
          <li key={t._id} style={{ marginBottom:6, display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ cursor:"pointer" }} onClick={() => toggleStatus(t)}>
              {t.status === "done" ? "✅" : t.status === "in-progress" ? "⏳" : "⬜"}
            </span>
            <span>{t.title}</span>
            <small style={{ color:C.text3 }}>({t.status})</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskManager;
