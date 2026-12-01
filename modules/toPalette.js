const execFile = require('child_process').execFile;
const getFFmpegPath = require('./ffmpegPath.js');

exports.toPalette = async() => {
	
return new Promise(function(resolve, reject) {

const args = [
'-y',
'-i', './public/output/animation.mp4',
'-filter_complex', '[0:v] palettegen',
'-preset', 'veryfast',
'./public/output/palette.png'
];

execFile(getFFmpegPath(), args, { maxBuffer: 10 * 1024 * 1024 }, function(err) {

if (err)
reject(err);
else
resolve('success');

});

});
	
};
