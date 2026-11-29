{
    let optionImages = document.querySelectorAll(".options img");
    let statusText = document.getElementById("playing");
    let audioPlayer = document.getElementById("audio-player");
    let volumeSlider = document.getElementById("volume");

    volumeSlider.addEventListener("input", function() {
        audioPlayer.volume = volumeSlider.value / 100;
    });

    optionImages.forEach(function(img) {

        img.style.cursor = "pointer";

        img.addEventL istener("click", function() {

            let artist = img.dataset.artist;
            let song = img.dataset.song || "a song";
            let music = img.dataset.src;

            statusText.textContent = "Loading " + song + " by " + artist;

            audioPlayer.src = music;
            audioPlayer.load();

            audioPlayer.play().then(function() {
                statusText.textContent = "Playing " + song + " by " + artist;

            }).catch(function() {
                statusText.textContent = "Could not play the song. Check the music file path!";
            });

        });

    });

    audioPlayer.addEventListener("pause", function() {
        document.querySelector(".player-img img").classList.remove("spin");
    });

    audioPlayer.addEventListener("play", function() {
        document.querySelector(".player-img img").classList.add("spin");
    });
}