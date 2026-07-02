// ======================================
// DearMe - Mood Wheel (Part 1)
// ======================================

// ----------------------
// Mood Data
// ----------------------

const moods = [
    { name: "Very Sad", emoji: "😭" },
    { name: "Sad", emoji: "😢" },
    { name: "Disappointed", emoji: "😞" },
    { name: "Anxious", emoji: "😟" },
    { name: "Neutral", emoji: "😐" },
    { name: "Content", emoji: "🙂" },
    { name: "Happy", emoji: "😊" },
    { name: "Excited", emoji: "🤩" },
    { name: "Angry", emoji: "😠" }
];

// ----------------------
// Elements
// ----------------------

const wheel = document.getElementById("moodWheel");
const centerEmoji = document.getElementById("centerEmoji");
const centerMood = document.getElementById("centerMood");

// ----------------------
// Wheel Settings
// ----------------------

const radius = 135;
const wheelCenter = 165;
const anglePerMood = 360 / moods.length;

let currentRotation = 0;
let selectedIndex = 5;

// ----------------------
// Build Mood Wheel
// ----------------------

function buildWheel() {

    wheel.innerHTML = "";

    moods.forEach((mood, index) => {

        const div = document.createElement("div");

        div.className = "mood";

        div.innerHTML = mood.emoji;

        div.dataset.index = index;

        const angle = index * anglePerMood - 90;

        const rad = angle * Math.PI / 180;

        const x = wheelCenter + radius * Math.cos(rad) - 31;

        const y = wheelCenter + radius * Math.sin(rad) - 31;

        div.style.left = x + "px";
        div.style.top = y + "px";

        div.addEventListener("click", () => {

            rotateTo(index);

        });

        wheel.appendChild(div);

    });

    updateSelection();

}

buildWheel();

// ----------------------
// Update Center
// ----------------------

function updateCenter() {

    centerEmoji.textContent = moods[selectedIndex].emoji;

    centerMood.textContent = moods[selectedIndex].name;

}

// ----------------------
// Update Selection Style
// ----------------------

function updateSelection() {

    document.querySelectorAll(".mood").forEach((moodDiv, index) => {

        moodDiv.classList.remove("selected");

        moodDiv.style.rotate = `${-currentRotation}deg`;

        if (index === selectedIndex)
            moodDiv.classList.add("selected");

    });

    updateCenter();

}

// ----------------------
// Rotate To Mood
// ----------------------

function rotateTo(index) {

    selectedIndex = index;

    currentRotation = -(index * anglePerMood);

    wheel.style.transition = "transform .4s ease";

    wheel.style.transform = `rotate(${currentRotation}deg)`;

    updateSelection();

}

// ======================================
// Drag Rotation
// ======================================

let dragging = false;
let startAngle = 0;
let initialRotation = 0;

// ----------------------
// Mouse Angle
// ----------------------

function getMouseAngle(e) {

    const rect = wheel.getBoundingClientRect();

    const cx = rect.left + rect.width / 2;

    const cy = rect.top + rect.height / 2;

    return Math.atan2(

        e.clientY - cy,

        e.clientX - cx

    ) * 180 / Math.PI;

}

// ----------------------
// Mouse Down
// ----------------------

wheel.addEventListener("mousedown", e => {

    dragging = true;

    startAngle = getMouseAngle(e);

    initialRotation = currentRotation;

    wheel.style.transition = "none";

});

// ----------------------
// Mouse Move
// ----------------------

document.addEventListener("mousemove", e => {

    if (!dragging) return;

    const angle = getMouseAngle(e);

    currentRotation = initialRotation + (angle - startAngle);

    wheel.style.transform = `rotate(${currentRotation}deg)`;

    document.querySelectorAll(".mood").forEach(mood => {

        mood.style.rotate = `${-currentRotation}deg`;

    });

});

// ----------------------
// Mouse Up
// ----------------------

document.addEventListener("mouseup", () => {

    if (!dragging) return;

    dragging = false;

    wheel.style.transition = "transform .35s ease";

    const nearest = Math.round(currentRotation / anglePerMood);

    currentRotation = nearest * anglePerMood;

    wheel.style.transform = `rotate(${currentRotation}deg)`;

    selectedIndex =
        ((-nearest % moods.length) + moods.length) % moods.length;

    updateSelection();

});

// ======================================
// Initial State
// ======================================

rotateTo(selectedIndex);

// ======================================
// DearMe - Flask Integration (Part 2)
// ======================================

// Form Elements
const form = document.getElementById("journalForm");
const diaryInput = document.getElementById("diary");
const dateInput = document.getElementById("date");
const titleInput = document.getElementById("title");

const responseSection = document.getElementById("responseSection");
const aiResponse = document.getElementById("aiResponse");

const submitButton = form.querySelector("button");

// --------------------------------------
// Set Today's Date Automatically
// --------------------------------------

window.addEventListener("DOMContentLoaded", () => {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    dateInput.value = `${year}-${month}-${day}`;

});

// --------------------------------------
// Submit Form
// --------------------------------------

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    submitButton.disabled = true;

    submitButton.innerHTML = "💙 DearMe is Reflecting...";

    aiResponse.innerHTML = "";

    responseSection.hidden = true;

    try {

        const response = await fetch("/reflect", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                date: dateInput.value,

                title: titleInput.value,

                mood: centerMood.textContent,

                diary: diaryInput.value

            })

        });

        if (!response.ok) {

            throw new Error("Server Error");

        }

        const data = await response.json();

        responseSection.hidden = false;

        aiResponse.innerHTML = data.reflection;

        responseSection.scrollIntoView({

            behavior: "smooth"

        });

    }

    catch (error) {

        responseSection.hidden = false;

        aiResponse.innerHTML =
            "Sorry... DearMe couldn't respond right now. Please try again.";

        console.error(error);

    }

    finally {

        submitButton.disabled = false;

        submitButton.innerHTML = "Reflect with DearMe";

    }

});