document.addEventListener('DOMContentLoaded', function () {
    console.log('Page Loaded Successfully ✅');
});

document.addEventListener('DOMContentLoaded', function () {
    console.log('Page Loaded Successfully ✅');
});

document.querySelectorAll(".heart-btn").forEach((btn) => {
    btn.addEventListener("click", function () {

        const icon = this.querySelector("i");

        if (icon.classList.contains("fa-regular")) {
            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");
            icon.style.color = "red";
        } else {
            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");
            icon.style.color = "#999";
        }

    });
});

const video = document.getElementById('myVideo');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');


setTimeout(() => {
    if (!video.paused) {
        playBtn.style.opacity = "0";
    }
}, 2000);

playBtn.addEventListener('click', () => {
    if (video.paused) {
        video.play();
        playBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`; // pause icon
        playBtn.style.opacity = "0";
    } else {
        video.pause();
        playBtn.innerHTML = `<i class="fa-solid fa-play"></i>`; // play icon
        playBtn.style.opacity = "1";
    }
});

playBtn.addEventListener('mouseenter', () => {
    playBtn.style.opacity = "1";
});
playBtn.addEventListener('mouseleave', () => {
    if (!video.paused) playBtn.style.opacity = "0";
});