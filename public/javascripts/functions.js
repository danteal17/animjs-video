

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



function animationAddTest() {
    return{
  y: '-100%',
  loop: true,
  loopDelay: 2000,
  duration: 500,
  ease: 'inOut(2)',
}
}
function highlightVS(code) {
  // 1. Escape HTML special characters first
  const escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 2. Single-pass regex to tokenize JS/anime.js code
  const tokenRegex = /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<string>(["'`])(?:\\.|(?!\3)[^\\])*\3)|(?<control>\b(?:return|if|else|for|while|switch|case|break|continue|import|export|from|default|try|catch|await|async)\b)|(?<keyword>\b(?:const|let|var|function|new|this|typeof|instanceof|true|false|null|undefined)\b)|(?<number>\b\d+(?:\.\d+)?\b)|(?<function>\b[a-zA-Z_$][\w$]*(?=\s*\())|(?<property>\b[a-zA-Z_$][\w$]*(?=\s*:))|(?<bracket>[()[\]{}])/g;

  let bracketDepth = 0;

  return escaped.replace(tokenRegex, (match, ...args) => {
    const groups = args[args.length - 1];

    if (groups.comment)  return `<span class="vs-comment">${match}</span>`;
    if (groups.string)   return `<span class="vs-string">${match}</span>`;
    if (groups.control)  return `<span class="vs-control">${match}</span>`;
    if (groups.keyword)  return `<span class="vs-keyword">${match}</span>`;
    if (groups.number)   return `<span class="vs-number">${match}</span>`;
    if (groups.function) return `<span class="vs-function">${match}</span>`;
    if (groups.property) return `<span class="vs-property">${match}</span>`;

    // Handle VS Bracket Pair Colorization
    if (groups.bracket) {
      const isOpening = match === '(' || match === '[' || match === '{';
      if (!isOpening) bracketDepth = Math.max(0, bracketDepth - 1);
      
      const colorIndex = bracketDepth % 3;
      if (isOpening) bracketDepth++;

      return `<span class="vs-bracket-${colorIndex}">${match}</span>`;
    }

    return match;
  });
}


function differenceInText(str1, str2) {
  let start = 0;
  while (
    start < str1.length &&
    start < str2.length &&
    str1[start] === str2[start]
  ) {
    start++;
  }

  let end1 = str1.length - 1;
  let end2 = str2.length - 1;
  while (
    end1 >= start &&
    end2 >= start &&
    str1[end1] === str2[end2]
  ) {
    end1--;
    end2--;
  }

  // If str2 has extra characters inserted inside str1:
  const addedInStr2 = str2.slice(start, end2 + 1);
  console.log(addedInStr2);
  //return addedInStr2;
}