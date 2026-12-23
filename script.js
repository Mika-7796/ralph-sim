

let candy = 1;
console.log(candy);



function Music() {
    document.getElementById("text").innerHTML = ("Ralph puts on some music he really likes. He sings along and dances a bit. His happiness and sense of purpose increases!");
    document.getElementById("happylevel").value += 10;

}
function Scroll() {
    document.getElementById("text").innerHTML = ("Ralph scrolls for a couple hours. At first, he did it to increase his happiness, but now it's more of a distraction from the world and his own boredom. His happiness and sense of purpose decreases.");
    document.getElementById("happylevel").value -= 10;

}
function Walk() {
    document.getElementById("text").innerHTML = ("Ralph goes outside for a walk. Without anything to distract him, he thinks about what's stressing him, clearing his mind. His stress decreases and his happiness increases.");
    document.getElementById("happylevel").value += 10;

}
function Sleep() {
    document.getElementById("text").innerHTML = ("Ralph gets a good quality and quantity of sleep. He feels more ready to tackle whatever the day brings him. His stress decreases and his happiness increases.");
    document.getElementById("happylevel").value += 10;

}
function Candy() {
    if (candy == 1) {
        
    document.getElementById("text").innerHTML = ("Ralph eats a piece of candy. It tastes really good! His happiness increases.");
    candy +=1;
    console.log("one");
    document.getElementById("happylevel").value += 10;

    } else {

    document.getElementById("text").innerHTML = ("Ralph eats more candy. It's harder for him to focus, and he feels a bit sick. His happiness decreases and his stress increases.");
    candy += 1;
    document.getElementById("happylevel").value -= 5;
    console.log("two");


    }
    console.log(candy);



}
function Exercise() {
    document.getElementById("text").innerHTML = ("LOL");
    document.getElementById("happylevel").value += 10;

}
function Read() {
    document.getElementById("text").innerHTML = ("LOL");
    document.getElementById("happylevel").value += 10;

}
function Socialize() {
    document.getElementById("text").innerHTML = ("LOL");
    document.getElementById("happylevel").value += 10;

}
function Journal() {
    document.getElementById("text").innerHTML = ("LOL");
    document.getElementById("happylevel").value += 10;

}
function Create() {
    document.getElementById("text").innerHTML = ("LOL");
    document.getElementById("happylevel").value += 10;

}


// Get the modal
var modal = document.getElementById("myModal");


// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// When the user clicks on the button, open the modal
// btn.onclick = function() {
// modal.style.display = "block";
// }

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}