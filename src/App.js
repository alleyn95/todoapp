import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  // ➕ EKLE
  const handleAdd = () => {
    if (text.trim() === "") return;

    if (editId !== null) {
      setTodos(
        todos.map((item) =>
          item.id === editId ? { ...item, text } : item
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        { id: Date.now(), text }
      ]);
    }

    setText("");
  };

  // ❌ SİL
  const handleDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  // ✏️ GÜNCELLE
  const handleEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  return (
    <div className="container">
      <h1>TODO APP</h1>

      {/* EKLEME ALANI */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Görev yaz..."
      />

      <button onClick={handleAdd}>
        {editId ? "Güncelle" : "Ekle"}
      </button>

      {/* LİSTELEME */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}

            <div>
              <button onClick={() => handleEdit(todo)}>✏️</button>
              <button onClick={() => handleDelete(todo.id)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
