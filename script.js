let input=document.getElementById("taskInput");
let addButton=document.getElementById("btn");
let taskList=document.getElementById("taskList");
let clearButton=document.getElementById("clearBtn");

addButton.addEventListener("click", function() {
    let task=input.value;
    if (task == "") {
        alert("Please enter a task!");
    }
    else{
        let li=document.createElement("li");
        // li.textContent=task;
        // taskList.appendChild(li);
        input.value="";

        let span=document.createElement("span");
        span.textContent=task;
        let editButton=document.createElement("button");
        editButton.textContent="Edit";

        let deleteButton=document.createElement("button");
        deleteButton.textContent="Delete";

        editButton.addEventListener("click", function() {
            let newTask=prompt("Edit your new task:");
            if (newTask != null && newTask.trim() != "") {
                span.textContent=newTask.trim();
        
    }

        });
        deleteButton.addEventListener("click", function() {
            li.remove();
        });
        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
        input.value="";
    }
});

clearButton.addEventListener("click", function() {
    taskList.innerHTML="";
});