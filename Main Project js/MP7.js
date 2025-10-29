let students = JSON.parse(localStorage.getItem("students")) || [];

const table = document.getElementById("studentTable");
const addBtn = document.getElementById("addBtn");
const search = document.getElementById("search");

addBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const cls = document.getElementById("class").value;
  const grade = document.getElementById("grade").value;

  if (!name || !age || !cls || !grade) return alert("Enter all details");

  students.push({ name, age, class: cls, grade });
  saveData();
  display();
});

function display(list = students) {
  table.innerHTML = "";
  list.forEach((s, i) => {
    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.age}</td>
        <td>${s.class}</td>
        <td>${s.grade}</td>
        <td>
          <button onclick="edit(${i})">✏</button>
          <button onclick="del(${i})">🗑</button>
        </td>
      </tr>`;
  });
}

function edit(i) {
  const s = students[i];
  document.getElementById("name").value = s.name;
  document.getElementById("age").value = s.age;
  document.getElementById("class").value = s.class;
  document.getElementById("grade").value = s.grade;
  del(i);
}

function del(i) {
  students.splice(i, 1);
  saveData();
  display();
}

function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}

search.addEventListener("input", e => {
  const keyword = e.target.value.toLowerCase();
  const filtered = students.filter(s => s.name.toLowerCase().includes(keyword));
  display(filtered);
});

display();
