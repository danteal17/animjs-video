const fs = require('fs');

exports.toHTML = async(data) => {
	
return new Promise(function(resolve, reject) {

let html = `
<html>
  <body style="margin:0px">
    <link rel="stylesheet" href="../stylesheets/style.css" />
    <link href="https://fonts.googleapis.com/css?family=Graduate:300,400,700" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;700&display=swap" rel="stylesheet">
    <script src="../javascripts/anime.umd.min.js"></script>
    ${data.html}
    <script>
      window.addEventListener("DOMContentLoaded", () => {
        const { createTimeline } = anime;
        ${data.animation} initiate();
      });
    </script>
  </body>
</html>
`;


fs.writeFileSync("./public/output/animation.html", html);

resolve('success');

});

};