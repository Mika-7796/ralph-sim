
var snd = new Audio("click.mp3");
var win = new Audio("win.mp3");
var lose = new Audio("lose.mp3");
var morph = new Audio("morph.mp3");



let music = 1
function Music() {

    snd.play();
    snd.currentTime=0;


     if (music == 1) {
        
    document.getElementById("text").innerHTML = ("Ralph puts on some music he really likes. He sings along and dances a bit. (+5 happiness)");
    document.getElementById("happylevel").value += 5;
    music +=1;

    } else if (music == 2) {
        
    document.getElementById("text").innerHTML = ("Ralph puts on some music he really likes. (+5 happiness)");
    document.getElementById("happylevel").value += 5;
    music +=1;


    } else {

    document.getElementById("text").innerHTML = ("Ralph is tired of listening to music... ");
    music += 1;


    }

    checkMeter();

}
let scroll = 1
function Scroll() {

    snd.play();
    snd.currentTime=0;


         if (scroll == 1) {
        
    document.getElementById("text").innerHTML = ("Ralph scrolls for one hour. It's really fun! But it's really hard for him to focus on other things now.. (+5 happiness)");
    document.getElementById("happylevel").value += 5;
    scroll +=1;

    } else {

    document.getElementById("text").innerHTML = ("Ralph scrolls for a couple hours. It's a good distraction, but his sense of purpose decreases. (-15 happiness)");
    document.getElementById("happylevel").value -= 15;

    }

    checkMeter();
}
let walk = 1
function Walk() {
             if (walk == 1 || walk == 2) {

    document.getElementById("text").innerHTML = ("Ralph goes outside for a walk. Without anything to distract him, he thinks about what's stressing him, clearing his mind. His stress decreases and his happiness increases. (+10 happiness)");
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
    document.getElementById("text").innerHTML = ("Ralph gets a good quality and quantity of sleep. He feels more ready to tackle whatever the day brings him. His stress decreases and his happiness increases. (+20 happiness)");
    document.getElementById("happylevel").value += 20;
    sleep += 1;
    walk = 1;
    music = 1;
    run = 1;
    social = 1;
    work = 1;
    jo = 1;
    create = 1;

    } else {
    document.getElementById("text").innerHTML = ("Ralph isn't sleepy. Wait 1 minute.");


    }


    checkMeter();
    snd.play();
    snd.currentTime=0;

}
function Candy() {
    if (candy == 1) {
        
    document.getElementById("text").innerHTML = ("Ralph eats a piece of candy. It tastes really good! (+10 happiness)");
    candy +=1;
    console.log("one");
    document.getElementById("happylevel").value += 10;
    checkMeter();

    } else {

    document.getElementById("text").innerHTML = ("Ralph eats more candy. It's harder for him to focus, and he feels a bit sick. (-5 happiness)");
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


    document.getElementById("text").innerHTML = ("Ralph excercises for an hour. He feels healthy and at peace! (+10 happiness)");
    document.getElementById("happylevel").value += 10;
    run += 1

    } else if (run == 2) {
    document.getElementById("text").innerHTML = ("Ralph excercises for another hour. It feels great, but he doesn't want to overdo it... (+5 happiness)");
    document.getElementById("happylevel").value += 5;
    run += 1
    
} else if (run >= 3) {
    document.getElementById("text").innerHTML = ("The amount Ralph is exercising makes him feel sick and unhappy. (-5 happiness)");
    document.getElementById("happylevel").value -= 5;
    run += 1

}
    checkMeter();
    snd.play();
    snd.currentTime=0;
}
read = 1
function Read() {
    if (read ==1) {
    document.getElementById("text").innerHTML = ("Ralph reads a book. He feels less stressed and more whimsical! (+10 happiness)");
    document.getElementById("happylevel").value += 10;
    read += 1;
    } else if (read == 2) {

    document.getElementById("text").innerHTML = ("Ralph is still digesting the pure brilliance of his last book.");

    }
    checkMeter();
    snd.play();
    snd.currentTime=0;
}
let social = 1
function Socialize() {
if (social == 1) {
    document.getElementById("text").innerHTML = ("Ralph hangs out with his friend, Charm. He has a very fun time. (+20 happiness)");
    social += 1
    document.getElementById("happylevel").value += 20;

} else if (social == 2) {
    document.getElementById("text").innerHTML = ("Ralph hangs out with his parents. They play a board game together. (+20 happiness)");
    social += 1
    document.getElementById("happylevel").value += 20;


} else {
        document.getElementById("text").innerHTML = ("Ralph's social battery is out :,)");


}
    
    checkMeter();
    snd.play();
    snd.currentTime=0;
}
let jo = 1;
function Journal() {
    if (jo == 1) {
    document.getElementById("text").innerHTML = ("Ralph journals about what's bothering him. He feels refreshed. (+15 happiness)");
    document.getElementById("happylevel").value += 15;
    jo += 1
    }
    else {
    document.getElementById("text").innerHTML = ("Ralph used too much brainpower journaling to do it again...");


    }
    checkMeter();
    snd.play();
    snd.currentTime=0;
}
let create = 1
function Create() {

    if (create == 1) {
    document.getElementById("text").innerHTML = ("Ralph draws a picture with crayons. He really likes it! (+10 happiness)");
    document.getElementById("happylevel").value += 10;
    create += 1
    } else if (create ==2) {
    document.getElementById("text").innerHTML = ("Ralph takes a hundred photos of nature. He found it fun! (+5 happiness)");
    document.getElementById("happylevel").value += 5;
    create += 1

    } else if (create == 3) {

    document.getElementById("text").innerHTML = ("Ralph ran out of ideas :,)");
        create += 1

    } else if (create == 4) {

    document.getElementById("text").innerHTML = ("Ralph tries making something despite a lack of inspiration. It fails miserably (-15 happiness)");
    document.getElementById("happylevel").value -= 15;

        


    }



    checkMeter();
    snd.play();
    snd.currentTime=0;
}

function Isolate() {
    document.getElementById("text").innerHTML = ("Ralph locks himself in his room all day. He feels very lonely. (-20 happiness)");
    document.getElementById("happylevel").value -= 20;
    checkMeter();
    snd.play();
    snd.currentTime=0;
}

function Gossip() {
    document.getElementById("text").innerHTML = ("Ralph talks about his friends behind their backs. He begins to judge himself more. (-10 happiness)");
    document.getElementById("happylevel").value -= 10;
    checkMeter();
    snd.play();
    snd.currentTime=0;
}

work = 1
function Work() {
    if (work ==1) {
    document.getElementById("text").innerHTML = ("Ralph does his job. He feels accomplished! (+5 happiness)");
    document.getElementById("happylevel").value += 5;
    work += 1
    } else if (work == 2) {
    document.getElementById("text").innerHTML = ("Ralph feels burned out from all the work he's doing... (-5 happiness)");
    document.getElementById("happylevel").value -= 5;

    }
    checkMeter();
    snd.play();
    snd.currentTime=0;
}


function StressEvent() {
    document.getElementById("text").innerHTML = ("Something stressful happens to Ralph ),: (-20 happiness)");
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
}, 60 * 1000);


var btn = document.getElementById("myBtn");


let candy = 1;
console.log(candy);
let hi = document.getElementById("happylevel");

let content = document.getElementById("content")
let smalltext = document.getElementById("smalltext")
console.log(hi);
console.log(hi.value);
function checkMeter() {

    if (hi.value >= 100) {
        modal.style.display = "block";
        content.textContent = "Ralph's happiness reached 100%!";
        smalltext.textContent = "Great job! Continue playing to find out how else you can affect Ralph.";
        win.play();
        win.currentTime=0;

    }

    if (hi.value <= 0) {
        modal.style.display = "block";
        content.textContent = "Ralph's happiness reached 0%...";
        smalltext.textContent = "Keep trying!";
        lose.play();
        lose.currentTime=0;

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
var naps = document.getElementsByClassName("oclose")[0];


span.onclick = function() {
  modal.style.display = "none";
    document.getElementById("happylevel").value = 30;

}


naps.onclick = function() {
  essay.style.display = "none";
    document.getElementById("happylevel").value = 30;

}