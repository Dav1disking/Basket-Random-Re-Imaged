const gm_player1 = document.getElementById("player-1");
const gm_player2 = document.getElementById("player-2");
const gm_connect = document.getElementById("connect");

const audio = document.getElementById("audio");

const mainScreen = document.getElementById("main-Screen");

gm_player1.addEventListener('mouseover', function(e){
    mainScreen.style.backgroundImage = "url(../images/SinglePlayer.jpg)";
})

gm_player2.addEventListener('mouseover', function(e){
    mainScreen.style.backgroundImage = "url(../images/2Player.jpg)";
})

gm_connect.addEventListener('mouseover', function(e){
    mainScreen.style.backgroundImage = "url(../images/Connect.jpg)";
})