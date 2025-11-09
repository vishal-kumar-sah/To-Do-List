
let input = document.getElementById("in");
let btn = document.querySelector("button");
let container = document.querySelector(".container");


let ul = document.createElement("ul");
ul.style.marginTop = "20px";
container.appendChild(ul);


btn.addEventListener("click", function () {
  let task = input.value.trim(); 

  if (task === "") {
    alert("Please enter a task!");
    return;
  }


  let li = document.createElement("li");
  li.textContent = task;

  
  let doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.style.marginLeft = "10px";
  doneBtn.style.backgroundColor = "green";
  doneBtn.style.color = "white";
  doneBtn.onclick = function () {
    li.style.textDecoration = "line-through";
    li.style.color = "gray";
  };


  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.style.marginLeft = "5px";
  delBtn.style.backgroundColor = "black";
  delBtn.style.color = "white";
  delBtn.onclick = function () {
    li.remove();
  };

  
  li.appendChild(doneBtn);
  li.appendChild(delBtn);


  ul.appendChild(li);

 
  input.value = "";
});
