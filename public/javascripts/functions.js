function createBox(num) {
    for (let i = 0; i < num; i++) {
        let box = document.createElement("div")
        box.className = "box"
        document.getElementsByClassName("container")[0].appendChild(box)
        
    }
}


function clear() {
    document.getElementsByClassName("container")[0].textContent = '';     
}
function createText(str) {
    let box = document.createElement("p")
    box.className = "text"
    box.innerHTML = str;
    document.getElementsByClassName("container")[0].appendChild(box)
        
}

function appearText(text = "") {
    var str   = text;
    var stringArray = str.split(/(\s+)/)
    stringArray.forEach(palabra => {
        createText(palabra)
    });
}