
var snd = new Audio("click.mp3");
var win = new Audio("win.mp3");
var lose = new Audio("lose.mp3");
var morph = new Audio("morph.mp3");


    document.getElementById("textlevel").textContent = document.getElementById("happylevel").value + "%";

let music = 1
function Music() {

    snd.play();
    snd.currentTime=0;


     if (music == 1) {
        
    document.getElementById("text").innerHTML = ("Ralph puts on some music he really likes. He sings along and dances a bit. +5 happiness!");
    document.getElementById("happylevel").value += 5;
    music +=1;

    } else if (music == 2) {
        
    document.getElementById("text").innerHTML = ("Ralph puts on some music he really likes. +5 happiness!");
    document.getElementById("happylevel").value += 5;
    music +=1;


    } else {

    document.getElementById("text").innerHTML = ("Ralph is tired of listening to music...");
    music += 1;


    }

    checkMeter();

}
let scroll = 1
function Scroll() {

    snd.play();
    snd.currentTime=0;


         if (scroll == 1) {
        
    document.getElementById("text").innerHTML = ("Ralph scrolls for one hour. It's really fun! But it's really hard for him to focus on other things now..");
    document.getElementById("happylevel").value += 5;
    scroll +=1;

    } else {

    document.getElementById("text").innerHTML = ("Ralph scrolls for a couple hours. It's a good distraction, but his sense of purpose decreases.");
    document.getElementById("happylevel").value -= 15;

    }

    checkMeter();
}
let walk = 1
function Walk() {
             if (walk == 1 || walk == 2) {

    document.getElementById("text").innerHTML = ("Ralph goes outside for a walk. Without anything to distract him, he thinks about what's stressing him, clearing his mind. His stress decreases and his happiness increases.");
    document.getElementById("happylevel").value += 10;

    walk +=1;

    } else {

    document.getElementById("text").innerHTML = ("Ralph is too tired to walk.");

    }

    checkMeter();

    checkMeter();
    snd.play();
    snd.currentTime=0;
}
let sleep = 1
function Sleep() {
    if (sleep == 1) {
    document.getElementById("text").innerHTML = ("Ralph gets a good quality and quantity of sleep. He feels more ready to tackle whatever the day brings him. His stress decreases and his happiness increases.");
    document.getElementById("happylevel").value += 5;
    sleep += 1;
    walk = 1;
    music = 1;
    run = 1;

    } else {
    document.getElementById("text").innerHTML = ("Ralph isn't sleepy.");


    }


    checkMeter();
    snd.play();
    snd.currentTime=0;

}
function Candy() {
    if (candy == 1) {
        
    document.getElementById("text").innerHTML = ("Ralph eats a piece of candy. It tastes really good! His happiness increases.");
    candy +=1;
    console.log("one");
    document.getElementById("happylevel").value += 10;
    checkMeter();

    } else {

    document.getElementById("text").innerHTML = ("Ralph eats more candy. It's harder for him to focus, and he feels a bit sick. His happiness decreases and his stress increases.");
    candy += 1;
    document.getElementById("happylevel").value -= 5;
    console.log("two");
    checkMeter();


    }
    console.log(candy);

    snd.play();
    snd.currentTime=0;

}
let run = 1
function Exercise() {

    if (run == 1) {


    document.getElementById("text").innerHTML = ("Ralph excercises for an hour. His happiness, healthiness, and peace of mind increases!");
    document.getElementById("happylevel").value += 10;
    run += 1

    } else if (run == 2) {
    document.getElementById("text").innerHTML = ("Ralph excercises for another hour. It feels great, but he doesn't want to overdo it...");
    document.getElementById("happylevel").value += 5;
    run += 1
    
} else if (run >= 3) {
    document.getElementById("text").innerHTML = ("The amount Ralph is exercising makes him feel sick and unhappy.");
    document.getElementById("happylevel").value -= 5;
    run += 1

}
    checkMeter();
    snd.play();
    snd.currentTime=0;
}
function Read() {
    document.getElementById("text").innerHTML = ("Ralph reads a book. His stress decreases and his happiness and whimsy increases!");
    document.getElementById("happylevel").value += 10;
    checkMeter();
    snd.play();
    snd.currentTime=0;
}
function Socialize() {
    document.getElementById("text").innerHTML = ("Ralph hangs out with his friend, Charm. He has a very fun time. His happiness increases!");
    document.getElementById("happylevel").value += 10;
    checkMeter();
    snd.play();
    snd.currentTime=0;
}
function Journal() {
    document.getElementById("text").innerHTML = ("Ralph journals about what's bothering him. He feels refreshed. His stress decreases!");
    document.getElementById("happylevel").value += 10;
    checkMeter();
    snd.play();
    snd.currentTime=0;
}
function Create() {
    document.getElementById("text").innerHTML = ("Ralph draws a picture with crayons. He really likes it! His happiness increases.");
    document.getElementById("happylevel").value += 10;
    checkMeter();
    snd.play();
    snd.currentTime=0;
}

function Isolate() {
    document.getElementById("text").innerHTML = ("Ralph locks himself in his room all day. He feels very lonely.");
    document.getElementById("happylevel").value -= 20;
    checkMeter();
    snd.play();
    snd.currentTime=0;
}


// Get the modal
var modal = document.getElementById("myModal");
var essay = document.getElementById("essay");

setInterval(function() {
    sleep = 1;
}, 15 * 1000);


var btn = document.getElementById("myBtn");


let candy = 1;
console.log(candy);
let hi = document.getElementById("happylevel");
let no = 1;
let lo = 1;
let content = document.getElementById("content")
let smalltext = document.getElementById("smalltext")
console.log(hi);
console.log(hi.value);
function checkMeter() {
    document.getElementById("textlevel").textContent = document.getElementById("happylevel").value + "%";

    if (hi.value >= 100 && no == 1) {
        modal.style.display = "block";
        content.textContent = "Ralph's happiness reached 100%!";
        smalltext.textContent = "Great job! Continue playing to find out how else you can affect Ralph.";
        win.play();
        win.currentTime=0;
        no = 2;
        lo = 1;
    }

    if (hi.value <= 0 && lo == 1) {
        modal.style.display = "block";
        content.textContent = "Ralph's happiness reached 0%...";
        smalltext.textContent = "Try again!";
        lose.play();
        lose.currentTime=0;
        lo = 2;

    }



}





btn.onclick = function() {
  essay.style.display = "block";
}

window.onclick = function(event) {
  if (event.target == essay) {
    essay.style.display = "none";
}

}


function woohoo2() {
    document.getElementById("woohoo").style.opacity = "1";
    morph.play();
    morph.currentTime=0;
}

function headphone() {
    document.getElementById("headphone").style.opacity = "1";
    morph.play();
    morph.currentTime=0;
}

var span = document.getElementsByClassName("close")[0];


span.onclick = function() {
  modal.style.display = "none";
}
