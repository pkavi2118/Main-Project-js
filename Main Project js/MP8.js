let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const list = document.getElementById("taskList");

document.getElementById("addTask").addEventListener("click", () => {
    const text = document.getElementById("taskInput").value;
    if (!text) return;
    tasks.push({ text, completed: false });
    save();
    render();
});

function render(filtered = tasks) {
    list.innerHTML = "";
    filtered.forEach((t, i) => {
        const li = document.createElement("li");
        li.innerHTML = `
      <input type="checkbox" ${t.completed ? "checked" : ""} onchange="toggle(${i})">
      <span class="${t.completed ? 'done' : ''}">${t.text}</span>
      <button onclick="remove(${i})">🗑</button>`;
        list.appendChild(li);
    });
}
function toggle(i) {
    tasks[i].completed = !tasks[i].completed;
    save(); render();
}
function remove(i) {
    tasks.splice(i, 1);
    save(); render();
}
function save() { localStorage.setItem("tasks", JSON.stringify(tasks)); }

document.getElementById("filter").addEventListener("change", e => {
    const v = e.target.value;
    if (v === "completed") render(tasks.filter(t => t.completed));
    else if (v === "pending") render(tasks.filter(t => !t.completed));
    else render();
});
render();
