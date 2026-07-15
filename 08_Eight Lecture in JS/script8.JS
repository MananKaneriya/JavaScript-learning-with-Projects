let modeBtn = document.querySelector("#mode");
let currMode = "light";

modeBtn.addEventListener("click", () => {
    if(currMode === "light") {
        document.body.style.backgroundColor = "black";
       
        currMode = "dark";  
    }else{
        document.body.style.backgroundColor = "white";
        currMode = "light";
    }

    console.log(currMode);
});