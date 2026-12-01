const execFile = require('child_process').execFile;
const getFFmpegPath = require('./ffmpegPath.js');

exports.toGif = async() => {
	
return new Promise(function(resolve, reject) {

const args = [
'-y',
'-i', './public/output/animation.mp4',
'-i', './public/output/palette.png',
'-filter_complex', '[0:v][1:v] paletteuse',
'-preset', 'veryfast',
'-loop', '0',
'./public/output/animation.gif'
];

execFile(getFFmpegPath(), args, { maxBuffer: 10 * 1024 * 1024 }, function(err) {

if (err)
reject(err);
else
resolve('success');

});

});
	
};
