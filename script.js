const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const iconPath = document.getElementById("iconPath");
const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");
const endTime = document.getElementById("endTime");
audio.addEventListener("loadedmetadata", () => {
  let minutes = Math.floor(audio.duration / 60);
  let seconds = Math.floor(audio.duration % 60);
  endTime.innerText = `${minutes}:${seconds}`;
});

audio.addEventListener("timeupdate", () => {
  let currentMinutes = Math.floor(audio.currentTime / 60);
  let currentSeconds = Math.floor(audio.currentTime % 60);
  currentTime.innerText = `${currentMinutes}:${
    currentSeconds < 10 ? "0" : ""
  }${currentSeconds}`;
});

let isPlaying = false;
window.onload = function () {
  iconPath.setAttribute(
    "d",
    "M12.14 8.753L6.658 13.55c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"
  );
};

playBtn.addEventListener("click", () => {
  if (isPlaying) {
    audio.pause();
    iconPath.setAttribute(
      "d",
      "M12.14 8.753L6.658 13.55c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"
    );
    playBtn.style.transform = "translateY(4px)";
  } else {
    audio.play();
    iconPath.setAttribute(
      "d",
      "M21.6 12a9.6 9.6 0 1 1-19.2 0 9.6 9.6 0 0 1 19.2 0ZM8.4 9.6a1.2 1.2 0 1 1 2.4 0v4.8a1.2 1.2 0 1 1-2.4 0V9.6Zm6-1.2a1.2 1.2 0 0 0-1.2 1.2v4.8a1.2 1.2 0 1 0 2.4 0V9.6a1.2 1.2 0 0 0-1.2-1.2Z"
    );
    playBtn.style.transform = "translateY(0px)";
  }
  isPlaying = !isPlaying;
});
audio.addEventListener("timeupdate", () => {
  const progress = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = progress + "%";
});