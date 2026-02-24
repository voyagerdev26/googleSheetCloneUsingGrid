let container = document.querySelector(".container");

// rows = 100 , columns = 26

let rows = 100;
let columns = 26;

// header row:

// i=0th row // 1st row ke columns
for (let j = 0;  j<= 26; j++) { 
  
      
  let cell=document.createElement("div");
  if(j==0){
    // cell.innerText = "↓->";
    cell.innerText="🏄‍♂️";
    
  }
  else{
    cell.innerText=String.fromCharCode(64+j);
  }
  cell.className="cell cell-header";
      // // cell.classList.add("cell")
  container.append(cell);
}

// next rows ke liyai 27 columns as 1st column is for serial no.
let count = 0;
for (let i = 1; i <= rows; i++) {
  for (let j = 0; j <= columns; j++) {
    let cell = document.createElement("div");
    if (j == 0) {
      cell.innerText = ++count;
      //   cell.style.backgroundColor="green"
      cell.classList.add("cell-header");
    } 
    else {
      //  cell.innerText = i + " " + j
      cell.setAttribute("data-row", i);
      cell.setAttribute("data-column", j);
      //  cell.contentEditable = true
      cell.setAttribute("contentEditable", true);
      cell.addEventListener("click", selectionLogic);
    }
    cell.classList.add("cell");

    container.append(cell);
  }
}

// using Js1 and Js2:

let set = new Set();
let cnt=0;
function selectionLogic(e) {
  console.log(e);
  let currentCell = e.target;
  // if (set.size == 0) {
  //   set.add(currentCell);
  //   currentCell.classList.add("selected");
  // } 
  // else if (e.metaKey == true || e.ctrlKey==true) {
  //   if (set.has(currentCell)) {
  //     set.delete(currentCell);
  //     currentCell.classList.remove("selected");
  //   }
  //   else {
  //     set.add(currentCell);
  //     currentCell.classList.add("selected");
  //   }
  // } 
  // else if (e.metaKey == false || e.ctrlKey==false) {
  //   for (let t of set) {
  //     t.classList.remove("selected");
  //   }
  //   set.clear();
  //   set.add(currentCell);
  //   currentCell.classList.add("selected");
  // }

  // 2nd way - using dom

  if (cnt==0) {
    
    currentCell.classList.add("selected");
    cnt++;
  } 
  else if (e.metaKey == true || e.ctrlKey==true) {
    if (currentCell.classList.contains("selected")) {
      
      currentCell.classList.remove("selected");
      cnt--;
    }
    else {
      
      currentCell.classList.add("selected");
      cnt++;
    }
  } 
  else if (e.metaKey == false || e.ctrlKey==false) {
    let selects=document.querySelectorAll(".selected");
    console.log(selects);
    for (let t of selects) {
      t.classList.remove("selected");
      cnt--;
    }
    
    
    currentCell.classList.add("selected");
    cnt++;
  }

  
}

let boldBtn = document.querySelector("#bold");

boldBtn.addEventListener("click", () => {
  for (let t of set) {
    t.style.fontWeight = t.style.fontWeight == "bold" ? "normal" : "bold";
  }
});
