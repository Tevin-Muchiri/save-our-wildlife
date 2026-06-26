const video = document.getElementById("wildlifeVideo");
const button = document.getElementById("toggleBtn");

button.addEventListener("click", () => {

    // If video is hidden, show it and play
    if (video.style.display === "none") {
        video.style.display = "block";
        video.play();
    }

    // If video is visible but paused, play it
    else if (video.paused) {
        video.play();
    }

    // If video is playing, pause and hide it
    else {
        video.pause();
        video.style.display = "none";
    }

});