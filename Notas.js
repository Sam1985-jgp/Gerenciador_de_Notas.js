<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Gerenciador de Notas</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f5f5f5;
      padding: 20px;
    }
    h1 {
      text-align: center;
      color: #333;
    }
    #app {
      max-width: 500px;
      margin: auto;
      background: #fff;
      padding: 20px;
      border-radius: 10px;
      box-shadow: 0px 0px 10px rgba(0,0,0,0.1);
    }
    input {
      width: 70%;
      padding: 10px;
      margin-right: 10px;
      border: 1px solid #ccc;
      border-radius: 5px;
    }
    button {
      padding: 10px 15px;
      background: #007bff;
      color: #fff;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }
    button:hover {
      background: #0056b3;
    }
    ul {
      list-style: none;
      padding: 0;
      margin-top: 20px;
    }
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f9f9f9;
      padding: 10px;
      margin-bottom: 8px;
      border-radius: 5px;
      border: 1px solid #ddd;
    }
    .remove-btn {
      background: #dc3545;
      padding: 5px 10px;
    }
    .remove-btn:hover {
      background: #a71d2a;
    }
  </style>
</head>
<body>
  <div id="app">
    <h1>Gerenciador de Notas</h1>
    <input type="text" id="noteInput" placeholder="Digite o título da nota">
    <button id="addNoteBtn">Adicionar Nota</button>
    <ul id="notesList"></ul>
  </div>

  <script>
    
    function getNotes() {
      return JSON.parse(localStorage.getItem("notes")) || [];
    }

    
    function saveNotes(notes) {
      localStorage.setItem("notes", JSON.stringify(notes));
    }

    
    function renderNotes() {
      const notesList = document.getElementById("notesList");
      notesList.innerHTML = "";

      const notes = getNotes();
      notes.forEach(note => {
        const li = document.createElement("li");
        li.textContent = note.title;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remover";
        removeBtn.classList.add("remove-btn");

        removeBtn.onclick = () => {
          removeNote(note.title);
        };

        li.appendChild(removeBtn);
        notesList.appendChild(li);
      });
    }

    
    function addNote() {
      const noteInput = document.getElementById("noteInput");
      const title = noteInput.value.trim();

      if (title === "") {
        alert("Digite um título para a nota!");
        return;
      }

      const notes = getNotes();

    
      if (notes.some(note => note.title === title)) {
        alert("Já existe uma nota com esse título!");
        return;
      }

      notes.push({ title });
      saveNotes(notes);
      renderNotes();

      noteInput.value = "";
    }

    
    function removeNote(title) {
      const notes = getNotes().filter(note => note.title !== title);
      saveNotes(notes);
      renderNotes();
    }

    
    document.getElementById("addNoteBtn").addEventListener("click", addNote);
    window.onload = renderNotes;
  </script>
</body>
</html>
