let play = document.getElementById('play');
let progressBar = document.getElementById('progressBar');
let audio = new Audio('Audio/1.mp3');

let currentSong = 1;

play.addEventListener('click', () => {
  if (audio.paused || audio.currentTime == 0) {
    audio.play();
    play.classList.remove('fa-circle-play');
    play.classList.add('fa-circle-pause');
  } else {
    audio.pause();
    play.classList.remove('fa-circle-pause');
    play.classList.add('fa-circle-play');
  }
});

audio.addEventListener('timeupdate', () => {
  let progress = (audio.currentTime / audio.duration) * 100;
  progressBar.value = progress;
  progressBar.style.background = `linear-gradient(to right, #21a600ff ${progress}%, #333 ${progress}%)`;
})


progressBar.addEventListener('input', function () {
  let value = this.value;
  this.style.background = `linear-gradient(to right, #21a600ff ${value}%, #333 ${value}%)`;
  audio.currentTime = (progressBar.value * audio.duration) / 100;
});



let playMusic = Array.from(document.getElementsByClassName('playMusic'));
// console.log(playMusic);

makeAllPlay = () => {
  playMusic.forEach((element) => {
    element.classList.remove('fa-circle-pause');
    element.classList.add('fa-circle-play');
  })
}

playMusic.forEach((element) => {
  element.addEventListener('click', (e) => {
    makeAllPlay();
    e.target.classList.remove('fa-circle-play');
    e.target.classList.add('fa-circle-pause');
    play.classList.remove('fa-circle-play');
    play.classList.add('fa-circle-pause');

    index = parseInt(e.target.id);
    currentSong = index;
    // console.log(index);
    audio.src = `Audio/${index}.mp3`;
    audio.currentTime = 0;
    audio.play();
    updateNowBar();
  })
});


let allMusic = Array.from(document.getElementsByClassName('music-card'));
//dummy DataBase
songs = [
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/1.jpg", songPath: "Audio/1.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/2.jpg", songPath: "Audio/2.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/3.jpg", songPath: "Audio/3.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/4.jpg", songPath: "Audio/4.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/5.jpg", songPath: "Audio/5.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/6.jpg", songPath: "Audio/6.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/7.jpg", songPath: "Audio/7.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/8.jpg", songPath: "Audio/8.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/9.jpg", songPath: "Audio/9.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/10.jpg", songPath: "Audio/10.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/11.jpg", songPath: "Audio/11.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/12.jpg", songPath: "Audio/12.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/13.jpg", songPath: "Audio/13.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/14.jpg", songPath: "Audio/14.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/15.jpg", songPath: "Audio/15.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/16.jpg", songPath: "Audio/16.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/17.jpg", songPath: "Audio/17.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/1.jpg", songPath: "Audio/18.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/5.jpg", songPath: "Audio/19.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/4.jpg", songPath: "Audio/20.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/3.jpg", songPath: "Audio/21.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/2.jpg", songPath: "Audio/22.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/1.jpg", songPath: "Audio/23.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/7.jpg", songPath: "Audio/24.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/6.jpg", songPath: "Audio/25.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/8.jpg", songPath: "Audio/26.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/9.jpg", songPath: "Audio/27.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/10.jpg", songPath: "Audio/28.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/12.jpg", songPath: "Audio/29.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/11.jpg", songPath: "Audio/30.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/13.jpg", songPath: "Audio/31.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/15.jpg", songPath: "Audio/32.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/14.jpg", songPath: "Audio/33.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/17.jpg", songPath: "Audio/34.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/16.jpg", songPath: "Audio/35.mp3" },
  { songName: "Guitar Song", songDes: "The best guitar music to relax your mind", songImage: "Images/8.jpg", songPath: "Audio/36.mp3" },
]

order = [...songs];

allMusic.forEach((element, i) => {
  element.getElementsByTagName('img')[0].src = songs[i].songImage;
  element.getElementsByClassName('img-title')[0].innerText = songs[i].songName;
  element.getElementsByClassName('img-description')[0].innerText = songs[i].songDes;
});

let shuffle = document.getElementById('shuffle');
let repeat = document.getElementById('repeat');
let nowBar = document.querySelector('.now-bar');

let songOnRepeat = false;
let songOnShuffle = false;

function shuffleSongs(originalOrder) {
  order = [...originalOrder];
  for (i = order.length - 1; i > 0; i--) {
    let j = Math.floor((Math.random) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

shuffle.addEventListener('click', () => {
  if (!songOnShuffle) {
    songOnShuffle = true;
    songOnRepeat = false;
    shuffle.classList.add('active');
    repeat.classList.remove('active');

    order = shuffleSongs(songs);

  } else {
    songOnShuffle = false;
    shuffle.classList.remove('active');

    order = songs;
  }
});

repeat.addEventListener('click', () => {
  if (!songOnRepeat) {
    songOnRepeat = true;
    songOnShuffle = false;
    repeat.classList.add('active');
    shuffle.classList.remove('active');
  } else {
    songOnRepeat = false;
    repeat.classList.remove('active');
  }
})





playNextSong = () => {
  if (!songOnRepeat) {
    let nextSong = (currentSong + 1) % playMusic.length;
    currentSong = nextSong == 0 ? 36 : nextSong;

    audio.src = order[currentSong - 1].songPath;
    audio.currentTime = 0;
    audio.play();
    updateNowBar();
  } else {
    audio.src = order[currentSong - 1].songPath;
    audio.currentTime = 0;
    audio.play();
    updateNowBar();

  }
}

playPrevSong = () => {
  let prevSong = (currentSong - 1);
  currentSong = prevSong == 0 ? 36 : prevSong;
  audio.src = `Audio/${currentSong}.mp3`;
  audio.currentTime = 0;
  audio.play();
  updateNowBar();

}

function updateNowBar() {
  nowBar.getElementsByTagName('img')[0].src = order[currentSong - 1].songImage;
  nowBar.getElementsByClassName('img-title-info')[0].innerText = order[currentSong - 1].songName;
  nowBar.getElementsByClassName('img-des-info')[0].innerText = order[currentSong - 1].songDes;
}

forward = document.getElementById('forward');
backward = document.getElementById('backward');

forward.addEventListener('click', () => {
  playNextSong();
})

audio.addEventListener('ended', () => {
  playNextSong();
})

backward.addEventListener('click', () => {
  playPrevSong();
})