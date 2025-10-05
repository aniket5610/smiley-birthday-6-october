const questionContainer = document.querySelector(".question-container");
// HTML uses just .result-container — the previous selector was incorrect
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

// /change the postion of no button
function moveNoButtonRandomly() {
  const containerRect = questionContainer.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  // Calculate max left/top so the button stays inside the container
  const maxLeft = Math.max(0, containerRect.width - btnRect.width);
  const maxTop = Math.max(0, containerRect.height - btnRect.height);

  const newX = Math.floor(Math.random() * maxLeft);
  const newY = Math.floor(Math.random() * maxTop);

  // Position relative to the questionContainer
  noBtn.style.position = 'absolute';
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
}

noBtn.addEventListener("mouseover", moveNoButtonRandomly);
// Add touch support for mobile devices (Android)
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButtonRandomly();
});

// yes button functionality

yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    // Try to play the video; some browsers block autoplay with sound. Video is muted/playsinline in HTML to improve the odds.
    if (gifResult) {
      const playPromise = gifResult.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay prevented - leave controls visible so user can tap to play.
          gifResult.muted = true;
        });
      }
    }
  }, 3000);
});
