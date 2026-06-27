const texts = [
    "Python Developer",
    "Java Programmer",
    "Mathematics Student",
    "Data Science Learner",
    "Machine Learning Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type() {
    if (count === texts.length) {
        count = 0;
    }

    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    const typedElement = document.getElementById("typed");
    if (typedElement) {
        typedElement.textContent = letter;
    }

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 1200);
    } else {
        setTimeout(type, 90);
    }
}

type();

const cards = document.querySelectorAll(".glass-card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (cardTop < windowHeight - 80) {
            card.classList.add("show");
        }
    });
});