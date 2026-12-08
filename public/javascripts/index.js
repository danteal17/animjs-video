const { createTimeline,stagger, splitText,scrambleText } = anime

let containerHTML = '';
let animationDuration = 0;






window.addEventListener("DOMContentLoaded", () => {

containerHTML = document.querySelectorAll('.container')[0].outerHTML;

// todo:

//can functions add to the animation timeline?
// need functions to create text and img
// movement must be in relation to the size, cause now its in 
//.container width height
//cool shit like complex fucking animations
// pass a text and it separates it by spaces, every x seconds next one appears
//basic title drop
//many objects reacing to one, stagger size
//a sim, just recorded




function initiate() {
clear()
// createBox(5)


const animeSnippet = String.raw`const anim = anime({
  targets: ".box",
  translateX: [0, 200],
  duration: 800,

});`;

const animeSnippet2 = String.raw`const anim = anime({
  targets: ".box",
  translateX: [0, 200],
  aaaaaa,
  duration: 800,

});`;


createText(animeSnippet)

//we need to do a transition, like text
//and change only the text that changed
// const codeContainer = document.getElementsByClassName('text')[0];
// codeContainer.innerHTML = highlightVS(animeSnippet);

differenceInText(animeSnippet,animeSnippet2)

return createTimeline()
.add( '.text',
  {
    
    innerHTML: scrambleText({ cursor:  '░▒▓█' }),
}
)
.add( '.text',
  {
    
    innerHTML: highlightVS(animeSnippet),
    duration:0
}
)
// .add(chars, animationAddTest(), stagger(50, { from: 'start' }));

//sube y loop
// const { chars } = splitText('.text', {
//   chars: {
//     wrap: 'clip',
//     clone: 'bottom'
//   },
// });


// return createTimeline()
// .add(chars, animationAddTest(), stagger(50, { from: 'start' }));


//3d loop up (tiene un loop raro cuando empieza)
// splitText('.text', {
//   chars: `<span class="char-3d word-{i}">
//     <em class="face face-top">{value}</em>
//     <em class="face-front">{value}</em>
//     <em class="face face-bottom">{value}</em>
//   </span>`,
// });

// const charsStagger = stagger(100, { from: 'start' });

// return createTimeline({ defaults: { ease: 'linear', loop: true, duration: 1000, loopDelay: 10, }})
// .add('.char-3d', { rotateX: -90 }, charsStagger)
// .add('.char-3d .face-top', { opacity: [.5, 0] }, charsStagger)
// .add('.char-3d .face-front', { opacity: [1, .5] }, charsStagger)
// .add('.char-3d .face-bottom', { opacity: [.5, 1] }, charsStagger);



// 	return createTimeline({
// loop: false,
// autoplay: true
// })
// .add({
//     targets: '.svg',
//     scale: [0, 1],
//     opacity: [0,1],
//     ease: 'outExpo',
//     duration: 1500,
//     endDelay: 0
// }).add({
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

const timeline = initiate();
animationDuration = timeline.duration / 1000;

const convert = async () => {

let data = {
html: containerHTML,
animation: initiate.toLocaleString(),
duration: animationDuration,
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
