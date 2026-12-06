const SQUARE_COUNT = 3;
const TIMER_SPEED = 10;
const SPEED = 2;

// Get Color Function
function getColor() {
    let colors = ["red", "blue", "green", "yellow", "purple", "orange"];
    return colors[Math.floor(Math.random() * colors.length)];
}

//First Square
const firstSquare = document.querySelector("#square");

firstSquare.style.left = "225px";//width/2 - boxwidth/2
firstSquare.style.top = "175px";

firstSquare.addEventListener("click", () => {
    alert("OMG YOU CLICKED ME!");
});

firstSquare.addEventListener("mouseover", () => {
    firstSquare.style.backgroundColor = getColor();
});//Added mousover BG-Color change


//All other Squares
let box = document.querySelector("#box");
for (let i = 0; i < SQUARE_COUNT; i++) {
    let square = document.createElement("img");
    square.src = "laughing_man.jpg";
    square.alt = "Catch the laughing man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";


    square.addEventListener("mouseover", () => {
        square.src = "Orochimaru.jpg";
    });//Added Orochimaru Mouseover! I custom sized it for 50x50px


    square.addEventListener("mouseout", () => {
        square.src = "laughing_man.jpg";
    });//Added when mouse leaves box, laughing man returns

    box.appendChild(square);
}

Array.from(box.children).forEach(
    (element) => {
        let dx = SPEED * (Math.random() * 2 - 1);
        let dy = SPEED * (Math.random() * 2 - 1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(() => {
            if (x <= 0 || x >= 450) {
                dx *= -1;
                element.style.backgroundColor = getColor();//Added BG-Color change.
                element.style.borderColor = getColor();//Added Border-Color change
            };
            if (y <= 0 || y >= 350) {
                dy *= -1;
                element.style.backgroundColor = getColor();//same
                element.style.borderColor = getColor();//same
            };
            x = x + dx;
            y = y + dy;
            element.style.left = x + "px";
            element.style.top = y + "px";
        }, TIMER_SPEED);//function, time in ms
    }
);