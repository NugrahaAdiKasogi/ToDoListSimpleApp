import { useState, useEffect } from "react"; // Import React dan Hook useState, useEffect
import "./TodoList.css"; // File styling yang akan kita buat nanti

function TodoList() {
  const [input, setInput] = useState(""); // State untuk menyimpan nilai input dari pengguna

  // State untuk menyimpan daftar To-Do
  const [todos, setTodos] = useState(() => {
    // Ambil data dari localStorage saat inisialisasi state
    const savedTodos = localStorage.getItem("todos");

    // Jika ada data, parse dan gunakan, jika tidak gunakan array kosong
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return [];
    }
  });

  useEffect(() => {
    // Efek samping untuk menyimpan To-Do List ke localStorage setiap kali ada perubahan pada todos
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // === Arrow Fungsi untuk menambahkan To-Do baru ===
  const handleAddTodo = () => {
    // Cegah penambahan To-Do kosong
    if (input.trim() === "") return; 

    //Buat Objek To-Do baru
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]); // Perbarui state To-Do List
    setInput(""); // Bersihkan input setelah menambahkan
  };

  // === Arrow Fungsi untuk menghapus To-Do ===
  const handleDeleteTodo = (id) => {
    //ambil id dari todo yang akan dihapus
    //buat array baru pakai filter yang berisi semua Todo kecuali id yang dihapus
    const updatedTodos = todos.filter((todo) => todo.id !== id); // Filter To-Do yang akan dihapus
    setTodos(updatedTodos); // Perbarui state To-Do List
  };

  //== Arrow Fungsi untuk Update Completed Status ===
  const handleToggleTodo = (idToggle) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === idToggle) {
        return { ...todo, completed: !todo.completed }; // Toggle status completed
      }
      return todo;
    });
    setTodos(updatedTodos); // Perbarui state To-Do List
  };

  // === JSX (Tampilan yang akan dirender) ===
  return (
    <div className="todo-container">
      {/* Ini Heading Judul */}
      <h1>My To-Do List 📝</h1>

      <div className="input-section">
        {/* Inputan */}
        <input
          type="text"
          placeholder="Tambahkan tugas baru..."
          value={input}
          // ketika input berubah, perbarui state input
          onChange={(e) => setInput(e.target.value)}
          // Tambah tugas ketika menekan Enter
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              handleAddTodo();
            }
          }}
        />
        {/* onclick akan ditambah ke daftar todo */}
        <button onClick={handleAddTodo}>Tambah</button>
      </div>

      {/* Menampilkan Daftar To-Do */}
      <ul className="todo-list">
        {/* Tampilan pakai map dengan variabel todos */}
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            {/* handleToggleToDo untuk coret Todo */}
            <span onClick={() => handleToggleTodo(todo.id)}>{todo.text}</span>
            {/* handleDelete di panggil */}
            <button
              className="delete-btn"
              onClick={() => handleDeleteTodo(todo.id)}
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
