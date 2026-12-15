"use strict";

/*==========================================================
    OUR STORY ❤️
    FOREVER.JS
    PART 1
==========================================================*/


/*==========================================================
    DOM
==========================================================*/

const hero = document.querySelector(".hero");

const heroCard = document.querySelector(".hero-card");

const replayButton = document.getElementById("replayStory");

// const music = document.getElementById("bgMusic");

// const musicBtn = document.getElementById("musicBtn");

const starsContainer = document.getElementById("stars");

const heartsContainer = document.getElementById("floatingHearts");

const shootingContainer = document.getElementById("shootingStars");

const moon = document.querySelector(".moon");


/*==========================================================
    PAGE INIT
==========================================================*/

window.addEventListener("DOMContentLoaded", () => {

    initializeForever();

});


function initializeForever(){

    createStars(180);

    initializeHero();

    initializeButtons();

}


/*==========================================================
    HERO ANIMATION
==========================================================*/

function initializeHero(){

    if(typeof gsap === "undefined") return;

    const tl = gsap.timeline();

    tl.from(".badge",{

        opacity:0,

        y:-40,

        duration:.8

    })

    .from(".hero h2",{

        opacity:0,

        y:40,

        duration:.8

    },"-=0.4")

    .from(".hero h1",{

        opacity:0,

        y:40,

        duration:.8

    },"-=0.5")

    .from(".hero p",{

        opacity:0,

        y:30,

        duration:.8

    },"-=0.4");

}


/*==========================================================
    STARS
==========================================================*/

function createStars(total){

    if(!starsContainer) return;

    const fragment = document.createDocumentFragment();

    for(let i=0;i<total;i++){

        const star = document.createElement("span");

        star.className = "star";

        const size = random(1,3);

        star.style.width = size + "px";

        star.style.height = size + "px";

        star.style.left = random(0,100) + "%";

        star.style.top = random(0,100) + "%";

        star.style.animationDuration = random(2,6) + "s";

        star.style.animationDelay = random(0,5) + "s";

        fragment.appendChild(star);

    }

    starsContainer.appendChild(fragment);

}


/*==========================================================
    BUTTONS
==========================================================*/

function initializeButtons(){

    if(!replayButton) return;

    replayButton.addEventListener(

        "click",

        replayStory

    );

}


/*==========================================================
    REPLAY
==========================================================*/

function replayStory(){

    if(typeof gsap === "undefined"){

        window.location.href="../index.html";

        return;

    }

    gsap.to("body",{

        opacity:0,

        duration:.8,

        onComplete(){

            window.location.href="../index.html";

        }

    });

}


/*==========================================================
    FLOATING HERO
==========================================================*/

if(typeof gsap !== "undefined"){

    gsap.to(".hero-card",{

        y:-10,

        repeat:-1,

        yoyo:true,

        duration:3,

        ease:"sine.inOut"

    });

}


console.log("✅ Forever Part 1 Loaded");
/*==========================================================
    OUR STORY ❤️
    FOREVER.JS
    PART 2
    Background Effects
==========================================================*/


/*==========================================================
    INITIALIZE EFFECTS
==========================================================*/

initializeEffects();

function initializeEffects(){

    startFloatingHearts();

    startShootingStars();

    initializeParallax();

}


/*==========================================================
    FLOATING HEARTS
==========================================================*/

function startFloatingHearts(){

    if(!heartsContainer) return;

    setInterval(createHeart,1200);

}

function createHeart(){

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.innerHTML = "❤";

    heart.style.left = random(5,95) + "%";

    heart.style.fontSize = random(14,28) + "px";

    heart.style.animationDuration = random(7,12) + "s";

    heart.style.opacity = random(.4,.9);

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },12000);

}


/*==========================================================
    SHOOTING STARS
==========================================================*/

function startShootingStars(){

    if(!shootingContainer) return;

    createShootingStar();

    setInterval(createShootingStar,6000);

}

function createShootingStar(){

    const star = document.createElement("div");

    star.className = "shooting-star";

    star.style.top = random(5,35) + "%";

    star.style.left = "-200px";

    shootingContainer.appendChild(star);

    if(typeof gsap === "undefined") return;

    gsap.fromTo(

        star,

        {

            x:0,

            y:0,

            opacity:0

        },

        {

            x:window.innerWidth + 350,

            y:450,

            opacity:1,

            duration:2.2,

            ease:"power1.out",

            onComplete(){

                star.remove();

            }

        }

    );

}


/*==========================================================
    MOON PARALLAX
==========================================================*/

function initializeParallax(){

    document.addEventListener(

        "mousemove",

        throttle((event)=>{

            if(typeof gsap === "undefined") return;

            const mouseX = event.clientX / window.innerWidth - .5;

            const mouseY = event.clientY / window.innerHeight - .5;

            if(moon){

                gsap.to(moon,{

                    x:mouseX * 40,

                    y:mouseY * 40,

                    duration:2,

                    ease:"power2.out"

                });

            }

            if(heroCard){

                gsap.to(heroCard,{

                    rotationY:mouseX * 8,

                    rotationX:-mouseY * 8,

                    x:mouseX * 12,

                    y:mouseY * 12,

                    duration:.8,

                    ease:"power2.out",

                    transformPerspective:1000,

                    transformOrigin:"center"

                });

            }

        },16)

    );

}


/*==========================================================
    REPLAY BUTTON HOVER
==========================================================*/

if(replayButton){

    replayButton.addEventListener("mouseenter",()=>{

        if(typeof gsap === "undefined") return;

        gsap.to(replayButton,{

            scale:1.06,

            duration:.3

        });

    });

    replayButton.addEventListener("mouseleave",()=>{

        if(typeof gsap === "undefined") return;

        gsap.to(replayButton,{

            scale:1,

            duration:.3

        });

    });

}


/*==========================================================
    MUSIC BUTTON HOVER
==========================================================*/

if(musicBtn){

    musicBtn.addEventListener("mouseenter",()=>{

        if(typeof gsap === "undefined") return;

        gsap.to(musicBtn,{

            rotate:20,

            scale:1.1,

            duration:.3

        });

    });

    musicBtn.addEventListener("mouseleave",()=>{

        if(typeof gsap === "undefined") return;

        gsap.to(musicBtn,{

            rotate:0,

            scale:1,

            duration:.3

        });

    });

}

console.log("✅ Forever Part 2 Loaded");
/*==========================================================
    OUR STORY ❤️
    FOREVER.JS
    PART 3
    Final Effects
==========================================================*/


/*==========================================================
    CURSOR HEART TRAIL
==========================================================*/

initializeCursorTrail();

function initializeCursorTrail(){

    document.addEventListener(

        "mousemove",

        throttle((event)=>{

            createCursorHeart(

                event.clientX,

                event.clientY

            );

        },60)

    );

}


function createCursorHeart(x,y){

    if(typeof gsap === "undefined") return;

    const heart = document.createElement("div");

    heart.innerHTML = "❤";

    heart.style.position = "fixed";

    heart.style.left = x + "px";

    heart.style.top = y + "px";

    heart.style.pointerEvents = "none";

    heart.style.color = "#ff4d8d";

    heart.style.fontSize = "14px";

    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    gsap.to(

        heart,

        {

            y:-35,

            opacity:0,

            scale:1.8,

            duration:1,

            ease:"power2.out",

            onComplete(){

                heart.remove();

            }

        }

    );

}


/*==========================================================
    STAR PARALLAX
==========================================================*/

document.addEventListener(

    "mousemove",

    throttle((event)=>{

        if(typeof gsap === "undefined") return;

        const x = (event.clientX / window.innerWidth - .5) * 10;

        const y = (event.clientY / window.innerHeight - .5) * 10;

        gsap.to(

            "#stars",

            {

                x,

                y,

                duration:2,

                ease:"power2.out"

            }

        );

    },20)

);


/*==========================================================
    SCROLL REVEAL
==========================================================*/

if(typeof gsap !== "undefined"){

    gsap.utils.toArray(

        ".letter, .love-grid .glass-card, .promise .glass-card, .ending .glass-card"

    ).forEach((element)=>{

        gsap.from(

            element,

            {

                scrollTrigger:{

                    trigger:element,

                    start:"top 85%"

                },

                opacity:0,

                y:60,

                duration:1

            }

        );

    });

}


/*==========================================================
    WINDOW RESIZE
==========================================================*/

window.addEventListener(

    "resize",

    debounce(()=>{

        if(typeof gsap === "undefined") return;

        gsap.set(

            "#stars",

            {

                clearProps:"transform"

            }

        );

    },250)

);


/*==========================================================
    PAGE VISIBILITY
==========================================================*/

document.addEventListener(

    "visibilitychange",

    ()=>{

        if(document.hidden){

            document.body.style.filter="brightness(.9)";

        }

        else{

            document.body.style.filter="brightness(1)";

        }

    }

);


/*==========================================================
    ENTER KEY
==========================================================*/

document.addEventListener(

    "keydown",

    (event)=>{

        if(event.key==="Enter"){

            replayStory();

        }

    }

);


/*==========================================================
    AUTO MUSIC
==========================================================*/

document.addEventListener(

    "click",

    ()=>{

        if(music && music.paused){

            music.play().catch(()=>{});

            musicBtn?.classList.add("playing");

        }

    },

    {once:true}

);


/*==========================================================
    CONSOLE
==========================================================*/

console.log(

    "%c❤️ FOREVER ❤️",

    "color:#ff4d8d;font-size:22px;font-weight:bold;"

);

console.log(

    "%cMade with ❤️ by Shyam",

    "color:#ffffff;font-size:15px;"

);

console.log(

    "%cForever Page Loaded Successfully",

    "color:#7f5af0;font-size:14px;"

);