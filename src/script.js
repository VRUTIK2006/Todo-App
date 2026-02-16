let todos = document.getElementById('todolist');

window.onload = function () {
    const saved = JSON.parse(this.localStorage.getItem("todos"));
    saved.forEach(todo => renderTodo(todo.text, todo.checked));
};

function addTodo() {
    let input = document.getElementById('inputtodo').value;
    if (input == "") {
        alert("Please Enter Some Todo...");
    }
    else {
        renderTodo(input, false);
        saveTodo();
        document.getElementById('inputtodo').value="";
    }
    
}

function renderTodo(text, checked) {

    const li = document.createElement("li");
    const img = document.createElement("img");
    const cancel = document.createElement("img");
    const span = document.createElement("span");

    img.src = "../assets/unchecked.png";
    img.className = "h-5";
    img.src = checked ? "../assets/check.png" : "../assets/unchecked.png";
    img.dataset.checked = checked ? "true" : "false";
    img.onclick = (() => {
        img.dataset.checked = img.dataset.checked == "false"
            ? "true" : "false";
        img.src = img.dataset.checked == "true" ? "../assets/check.png" : "../assets/unchecked.png";
        saveTodo();
    })

    span.textContent = text;

    cancel.src = "../assets/cancel.png";
    cancel.className = "h-4 cursor-pointer";
    cancel.onclick = (() => {
        li.remove();
        saveTodo();
    })

    const left = document.createElement("div");
    left.className = "flex gap-3 justify-center items-center"
    left.appendChild(img);
    left.appendChild(span);
    li.appendChild(left);
    li.appendChild(cancel);
    li.className = "mt-2  flex items-center justify-between"

    todos.appendChild(li);
}


function saveTodo() {
    const items = [];
    todos.querySelectorAll('li').forEach(li => {
        const img = li.querySelector('img');
        const text = li.querySelector('span').textContent;
        items.push({ text: text, checked: img.dataset.checked })
    });
    localStorage.setItem("todos", JSON.stringify(items));

}