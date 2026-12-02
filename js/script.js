// Website interactions will go here
console.log("Birthday adventure loaded!");


function flipCard(card) {
    card.classList.toggle("flipped");
}


// MEMORY LANE MUSIC

const memoryMusic = document.getElementById("memoryMusic");
const musicIcon = document.getElementById("musicIcon");

async function toggleMemoryMusic() {
    if (!memoryMusic) return;

    if (memoryMusic.paused) {
        try {
            await memoryMusic.play();
            musicIcon.textContent = "♫";
            musicIcon.style.color = "#E987B2";
        } catch (error) {
            console.error("Music could not be played:", error);
        }
    } else {
        memoryMusic.pause();
        musicIcon.textContent = "♪";
        musicIcon.style.color = "#754454";
    }
}



// FRIENDS PAGE MUSIC

const friendsMusic = document.getElementById("friendsMusic");
const friendsMusicIcon = document.getElementById("friendsMusicIcon");

async function toggleFriendsMusic() {
    if (!friendsMusic) return;

    if (friendsMusic.paused) {
        try {
            await friendsMusic.play();
            friendsMusicIcon.textContent = "♫";
            friendsMusicIcon.style.color = "#E987B2";
        } catch (error) {
            console.error("Music could not be played:", error);
        }
    } else {
        friendsMusic.pause();
        friendsMusicIcon.textContent = "♪";
        friendsMusicIcon.style.color = "#754454";
    }
}


// LETTER PAGE MUSIC

const letterMusic = document.getElementById("letterMusic");
const letterMusicIcon = document.getElementById("letterMusicIcon");

async function toggleLetterMusic() {
    if (!letterMusic) return;

    if (letterMusic.paused) {
        try {
            await letterMusic.play();
            letterMusicIcon.textContent = "♫";
            letterMusicIcon.style.color = "#E987B2";
        } catch (error) {
            console.error("Music could not be played:", error);
        }
    } else {
        letterMusic.pause();
        letterMusicIcon.textContent = "♪";
        letterMusicIcon.style.color = "#754454";
    }
}
