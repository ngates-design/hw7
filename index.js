// requirement 1 Button changes content
const spcl = document.querySelector("#spc");
const spcm = document.querySelector("#err")

spcl.addEventListener('click', function(){
    spcm.textContent = "i feel great"
});

// requirment 2 Style changes on input
const input = document.getElementById("inp")
const parg = document.getElementById('par')

input.addEventListener('input', function(){
    parg.textContent = "hey " + input.value
    
} )
//requirments 3 Dynamic list
const itemInput = document.getElementById("inp1");
const addBtn = document.getElementById("addBtn");
const alist = document.querySelector("#mest");

addBtn.addEventListener("click", function() {
  
  if (itemInput.value.trim() === "") return;

  const new1 = document.createElement("li");
  new1.textContent = itemInput.value + " ";

  // Bonus Create a remove button for this specific item
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.type = "button";

  removeBtn.addEventListener("click", function() {
    new1.remove();
  });

  new1.appendChild(removeBtn);s
  alist.appendChild(new1);

  itemInput.value = "";
});
