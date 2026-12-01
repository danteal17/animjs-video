# anime.js-to-mp4-gif

Records an anime.js animation in headless Chrome and exports it as an MP4 video and an optimized GIF using ffmpeg.

## Setup

```bash
npm install
npm start
```

Then open http://localhost:3000 and click **Convert**. The generated files are written to `public/output/` and are available at:

- http://localhost:3000/output/animation.mp4
- http://localhost:3000/output/animation.gif
- http://localhost:3000/output/animation.html

`npm install` downloads a native ffmpeg binary via `ffmpeg-static` for your OS, so no system-wide ffmpeg installation is needed. To use your own ffmpeg executable instead, set the `FFMPEG_BIN` environment variable:

```bash
FFMPEG_BIN=/usr/bin/ffmpeg npm start
```

The conversion needs internet access because the generated page loads anime.js and Google Fonts from CDNs.
