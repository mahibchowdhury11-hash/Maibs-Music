const audioPlayer = document.getElementById("audioPlayer");
const cdImage = document.getElementById("cd");

function hideElement(id) {
    const el = document.getElementById(id);
    if (el) {
        el.style.display = "none";
    }
}

function showElement(id) {
    const  el = document.getElementById(id);
    if (el) {
        el.style.display = "";
    }
}

hideElement("cd");

if (audioPlayer && cdImage) {
    audioPlayer.addEventListener("play", () => {
        showElement("cd");
        cdImage.classList.add("spinning");
    });

    audioPlayer.addEventListener("pause", () => {
        cdImage.classList.remove("spinning");
        hideElement("cd");
    });

    audioPlayer.addEventListener("ended", () => {
        cdImage.classList.remove("spinning");
        hideElement("cd");
    });
}