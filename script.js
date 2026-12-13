// This scroll activation was done by AI, and so was the demo, but wasn't counted in coding time tho 
const revealParagraphs = document.querySelectorAll(
    ".explanation .text > p, .explanation .explanation-pin > p"
);

document.body.classList.add("reveal-ready");

function revealScrolledParagraphs() {
    const revealLine = window.innerHeight * 0.55;
    const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

    revealParagraphs.forEach(paragraph => {
        if (
            paragraph.getBoundingClientRect().top <= revealLine ||
            atPageBottom
        ) {
            paragraph.classList.add("revealed");
        }
    });
}

window.addEventListener("scroll", revealScrolledParagraphs, {
    passive: true
});

revealScrolledParagraphs();




const demoArray = document.getElementById("demo-array");
const demoStep = document.getElementById("demo-step");
const demoProgress = document.getElementById("demo-progress");

const prevButton = document.getElementById("demo-prev");
const nextButton = document.getElementById("demo-next");
const resetButton = document.getElementById("demo-reset");

if (demoArray && demoStep && demoProgress) {
    const values = [1, 3, 5, 7, 9, 11, 13, 15];

    const steps = [
        {
            middle: 3,
            valid: [],
            removed: [],
            text: "Step 1: The middle value is 7. Since 7 > 6, the answer must be to its left."
        },
        {
            middle: 1,
            valid: [],
            removed: [3, 4, 5, 6, 7],
            text: "Step 2: Remove 7 and everything to its right. The new middle value is 3."
        },
        {
            middle: 2,
            valid: [1],
            removed: [3, 4, 5, 6, 7],
            text: "Step 3: Since 3 <= 6, save 3 as a possible answer and search to its right."
        },
        {
            middle: -1,
            valid: [1, 2],
            removed: [0, 3, 4, 5, 6, 7],
            text: "Step 4: The next middle value is 5. Since 5 <= 6, update the answer to 5."
        },
        {
            middle: -1,
            valid: [2],
            removed: [0, 1, 3, 4, 5, 6, 7],
            text: "Finished! No values remain to check. The largest number less than or equal to 6 is 5."
        }
    ];

    let currentStep = 0;

    values.forEach(value => {
        const tile = document.createElement("div");
        tile.className = "demo-number";
        tile.textContent = value;
        demoArray.appendChild(tile);
    });

    const tiles = [...demoArray.children];

    function renderStep() {
        const step = steps[currentStep];

        tiles.forEach((tile, index) => {
            tile.className = "demo-number";

            if (step.removed.includes(index)) {
                tile.classList.add("removed");
            }

            if (step.valid.includes(index)) {
                tile.classList.add("valid");
            }

            if (index === step.middle) {
                tile.classList.add("active");
            }
        });

        demoStep.textContent = step.text;
        demoProgress.textContent =
            `Step ${currentStep + 1} of ${steps.length}`;

        prevButton.disabled = currentStep === 0;
        nextButton.disabled = currentStep === steps.length - 1;

        nextButton.textContent =
            currentStep === steps.length - 1
                ? "Finished"
                : "Next step";
    }

    nextButton.addEventListener("click", () => {
        if (currentStep < steps.length - 1) {
            currentStep++;
            renderStep();
        }
    });

    prevButton.addEventListener("click", () => {
        if (currentStep > 0) {
            currentStep--;
            renderStep();
        }
    });

    resetButton.addEventListener("click", () => {
        currentStep = 0;
        renderStep();
    });

    renderStep();
}

// End of the AI code


// Now let's attempt a dark mode

// Small assistance from AI to learn about this querySelector. Every day a new thing!
const nighty = document.querySelector(".nighty");
nighty.innerHTML = '<div id="NightMode" onclick="darkControl()"><img id="sunmoonimage" src="Moon to Sun.png" alt="NightMode"></div>';

nightButton = document.getElementById("NightMode");
image = document.getElementById("sunmoonimage");
let body = document.body;
let dark = false;
let imageRefreshCount = 0;

function darkControl() {
    if (!dark){
        body.style.cssText = "--normal-font-color: #e9ebec; --normal-bg-color: #383636; --other-bg-color:rgb(25,25,25); --SunMoonGradient: radial-gradient(circle,rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.05) 60%, rgba(255, 255, 255, 0) 90%); transition:0.5s; --heroGradient:linear-gradient(var(--gradient-angle) in oklch, oklch(13.39% 0.0096 277.03) 0.0%, oklch(13.79% 0.0095 277.07) 3.2%, oklch(14.30% 0.0093 277.12) 6.5%, oklch(14.89% 0.0090 277.17) 9.7%, oklch(15.54% 0.0087 277.23) 12.9%, oklch(16.26% 0.0084 277.29) 16.1%, oklch(17.03% 0.0080 277.36) 19.4%, oklch(17.84% 0.0077 277.44) 22.6%, oklch(18.66% 0.0073 277.51) 25.8%, oklch(19.50% 0.0070 277.59) 29.0%, oklch(20.34% 0.0066 277.67) 32.3%, oklch(21.17% 0.0063 277.75) 35.5%, oklch(21.97% 0.0061 277.83) 38.7%, oklch(22.73% 0.0058 277.91) 41.9%, oklch(23.45% 0.0057 277.98) 45.2%, oklch(24.11% 0.0055 278.05) 48.4%, oklch(24.70% 0.0055 278.12) 51.6%, oklch(25.28% 0.0055 278.19) 54.8%, oklch(25.85% 0.0056 278.27) 58.1%, oklch(26.42% 0.0057 278.35) 61.3%, oklch(26.97% 0.0059 278.43) 64.5%, oklch(27.50% 0.0061 278.51) 67.7%, oklch(28.02% 0.0063 278.59) 71.0%, oklch(28.52% 0.0066 278.66) 74.2%, oklch(29.00% 0.0068 278.74) 77.4%, oklch(29.45% 0.0071 278.81) 80.6%, oklch(29.87% 0.0073 278.88) 83.9%, oklch(30.27% 0.0076 278.95) 87.1%, oklch(30.63% 0.0078 279.01) 90.3%, oklch(30.96% 0.0080 279.06) 93.5%, oklch(31.25% 0.0082 279.11) 96.8%, oklch(31.50% 0.0083 279.14) 100.0%); --sidebarGradient: linear-gradient(160deg, #1d1d1d, #1817143a);";
        dark = true;
    } else{
        body.style.cssText = "--normal-font-color: rgb(25, 25, 25); --normal-bg-color:#FFFFF0; --other-bg-color: #FFFACD; --SunMoonGradient: radial-gradient(circle,rgba(255, 232, 117, 1) 0%, rgba(255, 232, 117, 0.05) 60%, rgba(255, 231, 112, 0) 100%); transition:0.5s; --heroGradient:linear-gradient( var(--gradient-angle), rgba(255, 183, 3, 1) 0%, rgba(255, 170, 3, 1) 20%, rgba(255, 192, 3, 1) 45%, rgba(255, 200, 3, 1) 80%, rgba(255, 183, 3, 1) 100% ); --sidebarGradient: linear-gradient(160deg,#ffab02, #e9cf5d3a);";
        dark=false;
    }
    localStorage.setItem('dark', dark);
    // Originally used this: https://bobbyhadz.com/blog/javascript-refresh-image-with-new-one-at-same-url
    // But it didn't work so I used the following method instead, which was unfortunately made by AI.
    const imageUrl = new URL(
        dark ? "Sun to Moon.png" : "Moon to Sun.png",
        image.src
    );
    image.src = imageUrl.href;
}

if (localStorage.getItem("dark") != null){
    storedDark = localStorage.getItem('dark');
    // OMG!!!! I've been like half an hour or 20 minutes trying to debug it, then it turned out to be stored as "true" not true.
    // Was hoping no AI in this part, but unfortunately AI debugged this line.
    if(storedDark == "true"){
        darkControl();
    }
} else{
    storedDark = localStorage.getItem('dark');
}

// Now, the code for the navbar I guess
const sidenav = document.querySelector(".sidenav");
const menuToggle = document.querySelector(".menu-toggle");

let sidenavOpen = false;

function toggleNav(){
    if (sidenavOpen){
        menuToggle.style.marginLeft = "0";
        sidenav.style.width = "0";
        sidenavOpen = false;
    } else{
        menuToggle.style.marginLeft = "250px";
        sidenav.style.width = "250px";
        sidenavOpen = true;
    }
}

// Assisted by AI
document.addEventListener("click", function(event) {
    if ((!sidenav.contains(event.target) && !menuToggle.contains(event.target)) && sidenavOpen) {
        toggleNav();
    }
});
// Till here

function up(){
    // credit: https://iamdustan.com/smoothscroll/
    window.scroll({ top: 0, left: 0, behavior: 'smooth' });
}

const upDIV = document.querySelector(".upDIV");
upDIV.innerHTML = '<button onclick="up()" id="up"><i class="fa-solid fa-circle-chevron-up"></i></button>';

const progresser = document.querySelector(".progresser");
progresser.innerHTML = '<div class="progressbar"><div class="progress"></div></div>';

window.onbeforeunload = null;
