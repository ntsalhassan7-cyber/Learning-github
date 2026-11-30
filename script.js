const songTitle = document.querySelector("#song-title");
<<<<<<< HEAD
songTitle.textContent = "No Role Modelz — J. Cole";

function songExists(title) {
  return songTitle.textContent === title;
}
=======
songTitle.textContent = "Middle Child — J. Cole";
>>>>>>> change-song-title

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