console.log("Here");
const audios = document.querySelectorAll('audio');
console.log(audios);
console.log(typeof audios);
// audios[0].addEventListener("play", (event) => { 
//     console.log("playing");
//     audios[1].play();
//     console.log("playing")
//     audios[1].pause();
//     console.log("paused")
// })
//  audios[1].addEventListener("play", (event) => { 
//   console.log("playing");
//    audios[0].play();
//     console.log("playing")
//     audios[0].pause();
//    console.log("paused")
//  })
 audios.forEach((audio) => {
    audio.addEventListener("play", (event) => {
        audios.forEach(otherAudio => {
            if (otherAudio !== audio) {
                otherAudio.pause();
            }

        });
    })
 })