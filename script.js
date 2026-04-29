console.log("welcome to spotify");

//Initialize the variables
let songIndex=0;
let audioElement = new Audio('1.mp3');
let masterPlay=document.getElementById("masterPlay");
let myProgressBar=document.getElementById("myProgressBar");
let gif=document.getElementById("gif");
let masterSongName=document.getElementById('masterSongName');
let songItems=Array.from(document.getElementsByClassName('songItem'));
let songs=[
    {songName:"Jalebi Baby", filePath:"1.mp3", coverPath:"cover.jpg"},
    {songName:"Khuda Jaane", filePath:"2.mp3", coverPath:"cover2.jpg"},
    {songName:"Darkhaast", filePath:"3.mp3", coverPath:"cover3.jpg"},
    {songName:"Jab Tak Hai Jaan", filePath:"4.mp3", coverPath:"cover 4.jpg"},
    {songName:"Dooriyan", filePath:"5.mp3", coverPath:"cover5.jpg"},
    {songName:"Daaru Desi", filePath:"6.mp3", coverPath:"cover6.jpg"},
    {songName:"Saiyaara", filePath:"7.mp3", coverPath:"cover7.jpg"},
    {songName:"Bargad", filePath:"8.mp3", coverPath:"cover8.jpg"},
    
]
songItems.forEach((element,i) =>{ 
    element.getElementsByTagName("img")[0].src=songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText=songs[i].songName;

});
//handle play/pause/paly
masterPlay.addEventListener('click', () =>{
    if(audioElement.paused||audioElement.currentTime<=0){
        audioElement.play(); 
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity=1;
    }else{
        audioElement.pause(); 
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
         gif.style.opacity=0;

    }

})
//listen to events
audioElement.addEventListener('timeupdate', () => {
    if (!isNaN(audioElement.duration)) {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        myProgressBar.value = progress;
    }
});

myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime=(myProgressBar.value*audioElement.duration)/100;
})
const makeAllPlays=()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
         element.classList.remove('fa-circle-pause');
         element.classList.add('fa-circle-play');

    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) =>{
    element.addEventListener('click',(e)=>{
        makeAllPlays();
        songIndex=parseInt(e.target.id);
        e.target.classList.remove('fa-circle-play');
        e.target.classList.add('fa-circle-pause');
        audioElement.src=`${songIndex+1}.mp3`;
        gif.style.opacity=1;
        masterSongName.innerText=songs[songIndex].songName;
        audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    })

})
document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>8){
        songIndex=0;

    }else{
        songIndex += 1;
    }
     audioElement.src=`${songIndex+1}.mp3`;
     masterSongName.innerText=songs[songIndex].songName;
    audioElement.currentTime=0;
    audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
        
    
})
document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex>=9){
        songIndex=0;

    }else{
        songIndex -= 1;
    }
     audioElement.src=`${songIndex+1}.mp3`;
     masterSongName.innerText=songs[songIndex].songName;
    audioElement.currentTime=0;
    audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
        
    
})