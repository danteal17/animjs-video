const {stagger,splitText} = anime 
window.addEventListener("DOMContentLoaded", () => {
	
let timeline = anime.timeline({
loop: false,
autoplay: true
})
clear()
createBox(5)
appearText("hola gente buen dia")

// todo:

// need functions to create text and img
// movement must be in relation to the size, cause now its in 
//.container width height
//cool shit like complex fucking animations
// pass a text and it separates it by spaces, every x seconds next one appears
//basic title drop
//many objects reacing to one, stagger size
//a sim, just recorded

function initiate() {	
	const { chars } = splitText('p', {
  chars: {
    wrap: 'clip',
    clone: 'bottom'
  },
});

createTimeline()
.add(chars, {
  y: '-100%',
  loop: true,
  loopDelay: 350,
  duration: 750,
  ease: 'inOut(2)',
}, stagger(150, { from: 'center' }));
// timeline.add({
//     targets: '.text',
//     scale: [0, 1],
//     opacity: [0,1],
//     delay:stagger(500),
//     easing: 'easeOutExpo',
//     duration: 1500,
//     endDelay: 0
// })
// .add({
//     targets: '.company',
// 	"translateX": [-150, 0],
//     opacity: [0,1],
//     duration: 2000,
//     endDelay: 0
// }).add({
//     targets: '.slogan',
// 	"translateY": [50, 0],
//     opacity: [0,1],
//     duration: 1000,
//     endDelay: 0
// })

};

initiate();


const convert = async () => {
	
let data = {
html: document.querySelectorAll('.container')[0].outerHTML,
animation: initiate.toLocaleString(),
duration: Number(timeline.duration/1000),
width: document.querySelectorAll('.container')[0].offsetWidth,
height: document.querySelectorAll('.container')[0].offsetHeight,
}

const response = await fetch("/convert-to-video", {
method: "POST",
headers: {
"content-type": "application/json",
},
body: JSON.stringify(data),
});

};

document.querySelectorAll('.button')[0].onclick = convert;
	
});