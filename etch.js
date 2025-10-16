let container = document.getElementById("container")
for(let i =0;i<16;i++){
    for(let j =0;j<16;j++){
    let newDiv = document.createElement("div");
    newDiv.className="newDiv";
    newDiv.addEventListener("mouseover",()=>{
    newDiv.style.backgroundColor = "blue"
})
    container.appendChild(newDiv);
}
}

let getGridSize = document.getElementById("gridSize")

getGridSize.addEventListener("click",()=>{
   let gridSize = prompt(getGridSize.textContent);
   while(gridSize>100){
    gridSize = prompt("Give me smaller than 100!")
   }
   document.documentElement.style.setProperty('--grid-size', gridSize)
   container.innerHTML = "";
    for(let i =0;i<gridSize;i++){
    for(let j =0;j<gridSize;j++){
    let newDiv = document.createElement("div");
    newDiv.className="newDiv";
    newDiv.addEventListener("mouseover",()=>{
    newDiv.style.backgroundColor = "green"
})
    container.appendChild(newDiv);
}
}
})

