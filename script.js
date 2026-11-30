const songTitle = document.querySelector("#song-title");
songTitle.textContent = "Middle Child — J. Cole";

function createSong(){
    console.log(`${songTitle} and a new song was made`)
}
const playButton = document.querySelector("#play-button");

playButton.addEventListener("click", function () {
  if (playButton.textContent === "Play") {
    playButton.textContent = "Pause";
  } else {
    playButton.textContent = "Play";
  }
});