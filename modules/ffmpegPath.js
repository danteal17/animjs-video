const fs = require('fs');

// ffmpeg-static downloads the right binary for the current OS during `npm install`.
// Set FFMPEG_BIN to use a custom ffmpeg executable instead.
const ffmpegPath = require('ffmpeg-static');

module.exports = function getFFmpegPath() {
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
    throw new Error(
      'ffmpeg binary not found. Re-run `npm install`, or set FFMPEG_BIN to a valid ffmpeg executable.'
    );
  }

  return ffmpegPath;
};
