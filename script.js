

function Music() {
    document.getElementById("text").innerHTML = ("Ralph puts on some music he really likes. He sings along and dances a bit. His happiness and sense of purpose increases!");
    document.getElementById("happylevel").value += 10;
    console.log("music clicked")
    checkMeter();

}
function Scroll() {
    document.getElementById("text").innerHTML = ("Ralph scrolls for a couple hours. At first, he did it to increase his happiness, but now it's more of a distraction from the world and his own boredom. His happiness and sense of purpose decreases.");
    document.getElementById("happylevel").value -= 10;
    checkMeter();

}
function Walk() {
    document.getElementById("text").innerHTML = ("Ralph goes outside for a walk. Without anything to distract him, he thinks about what's stressing him, clearing his mind. His stress decreases and his happiness increases.");
    document.getElementById("happylevel").value += 10;
    checkMeter();

}
function Sleep() {
    document.getElementById("text").innerHTML = ("Ralph gets a good quality and quantity of sleep. He feels more ready to tackle whatever the day brings him. His stress decreases and his happiness increases.");
    document.getElementById("happylevel").value += 10;
    checkMeter();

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



}
function Exercise() {
    document.getElementById("text").innerHTML = ("Ralph excercises for an hour. His happiness, healthiness, and peace of mind increases!");
    document.getElementById("happylevel").value += 20;
    checkMeter();

}
function Read() {
    document.getElementById("text").innerHTML = ("Ralph reads a book. His stress decreases and his happiness and whimsy increases!");
    document.getElementById("happylevel").value += 10;
    checkMeter();

}
function Socialize() {
    document.getElementById("text").innerHTML = ("Ralph hangs out with his friend, Charm. He has a very fun time. His happiness increases!");
    document.getElementById("happylevel").value += 10;
    checkMeter();

}
function Journal() {
    document.getElementById("text").innerHTML = ("Ralph journals about what's bothering him. He feels refreshed. His stress decreases!");
    document.getElementById("happylevel").value += 10;
    checkMeter();

}
function Create() {
    document.getElementById("text").innerHTML = ("LOL");
    document.getElementById("happylevel").value += 10;
    checkMeter();

}


// Get the modal
var modal = document.getElementById("myModal");
var essay = document.getElementById("essay");



// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

window.onclick = function(event) {
  if (event.target == essay) {
    essay.style.display = "none";
  }
}

var btn = document.getElementById("myBtn");


let candy = 1;
console.log(candy);
let hi = document.getElementById("happylevel");
console.log(hi);
console.log(hi.value);
function checkMeter() {
    if (hi.value >= 100) {
        modal.style.display = "block";
        console.log("MODAL BROUGHT UP")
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