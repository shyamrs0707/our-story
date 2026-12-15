"use strict";


const hero = document.querySelector(".hero");

const glassCard = document.querySelector(".glass-card");

const startButton = document.getElementById("startJourney");

const starsContainer = document.getElementById("stars");

const heartsContainer = document.getElementById("floatingHearts");

const shootingContainer = document.getElementById("shootingStars");

const moon = document.querySelector(".moon");


/*==========================================================
    PAGE INIT
==========================================================*/

window.addEventListener("DOMContentLoaded", () => {

    initializeHome();

});


function initializeHome(){

    createStars(180);

    initializeHero();

    initializeNavigation();

}


/*==========================================================
    HERO ANIMATION
==========================================================*/

function initializeHero(){

    if(typeof gsap === "undefined") return;

    gsap.set("#startJourney",{
        opacity:1,
        scale:1,
        clearProps:"all"
    });

    const tl = gsap.timeline();

    tl.from(".badge",{
        y:-30,
        opacity:0,
        duration:.6
    })

    .from(".hero h2",{
        y:30,
        opacity:0,
        duration:.6
    },"-=0.3")

    .from(".hero h1",{
        y:30,
        opacity:0,
        duration:.6
    },"-=0.3")

    .from(".hero p",{
        y:30,
        opacity:0,
        duration:.6
    },"-=0.3")

    .from("#startJourney",{
        y:20,
        opacity:0,
        duration:.5
    })

    .from(".hero small",{
        opacity:0,
        duration:.4
    });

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

        star.style.animationDuration = random(2,5) + "s";

        star.style.animationDelay = random(0,5) + "s";

        fragment.appendChild(star);

    }

    starsContainer.appendChild(fragment);

}


/*==========================================================
    GLASS FLOAT
==========================================================*/

if(typeof gsap !== "undefined"){

    gsap.to(".glass-card",{

        y:-12,

        repeat:-1,

        yoyo:true,

        ease:"sine.inOut",

        duration:3

    });

}


/*==========================================================
    NAVIGATION
==========================================================*/

function initializeNavigation(){

    if(!startButton) return;

    startButton.addEventListener(

        "click",

        openStory

    );

}


function openStory(){

    if(typeof gsap === "undefined"){

        window.location.href="pages/story.html";

        return;

    }

    gsap.to(".glass-card",{

        opacity:0,

        y:-40,

        scale:.9,

        duration:.7

    });

    gsap.to("body",{

        opacity:0,

        duration:.8,

        delay:.2,

        onComplete(){

            window.location.href="pages/story.html";

        }

    });

}

console.log("✅ Index Part 1 Loaded");
/*==========================================================
    OUR STORY ❤️
    INDEX.JS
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

    const heart=document.createElement("span");

    heart.className="floating-heart";

    heart.innerHTML="❤";

    heart.style.left=random(5,95)+"%";

    heart.style.fontSize=random(14,28)+"px";

    heart.style.animationDuration=random(7,12)+"s";

    heart.style.opacity=random(.4,.9);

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

    const star=document.createElement("div");

    star.className="shooting-star";

    star.style.top=random(5,35)+"%";

    star.style.left="-200px";

    shootingContainer.appendChild(star);

    gsap.fromTo(

        star,

        {

            x:0,

            y:0,

            opacity:0

        },

        {

            x:window.innerWidth+350,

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

            const mouseX=(event.clientX/window.innerWidth-.5);

            const mouseY=(event.clientY/window.innerHeight-.5);

            if(moon){

                gsap.to(

                    moon,

                    {

                        x:mouseX*40,

                        y:mouseY*40,

                        duration:2,

                        ease:"power2.out"

                    }

                );

            }

            if(glassCard){

                gsap.to(

                    glassCard,

                    {

                        rotationY:mouseX*8,

                        rotationX:-mouseY*8,

                        x:mouseX*15,

                        y:mouseY*15,

                        duration:.8,

                        ease:"power2.out",

                        transformPerspective:1000,

                        transformOrigin:"center"

                    }

                );

            }

        },16)

    );

}


/*==========================================================
    BUTTON HOVER
==========================================================*/

if(startButton){

    startButton.addEventListener(

        "mouseenter",

        ()=>{

            gsap.to(startButton,{

                scale:1.06,

                duration:.3

            });

        }

    );

    startButton.addEventListener(

        "mouseleave",

        ()=>{

            gsap.to(startButton,{

                scale:1,

                duration:.3

            });

        }

    );

}


/*==========================================================
    MUSIC BUTTON HOVER
==========================================================*/

const musicButton=document.getElementById("musicBtn");

if(musicButton){

    musicButton.addEventListener(

        "mouseenter",

        ()=>{

            gsap.to(

                musicButton,

                {

                    rotate:20,

                    scale:1.1,

                    duration:.3

                }

            );

        }

    );

    musicButton.addEventListener(

        "mouseleave",

        ()=>{

            gsap.to(

                musicButton,

                {

                    rotate:0,

                    scale:1,

                    duration:.3

                }

            );

        }

    );

}

console.log("✅ Index Part 2 Loaded");
/*==========================================================
    OUR STORY ❤️
    INDEX.JS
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

    const heart=document.createElement("div");

    heart.innerHTML="❤";

    heart.style.position="fixed";

    heart.style.left=x+"px";

    heart.style.top=y+"px";

    heart.style.pointerEvents="none";

    heart.style.color="#ff4d8d";

    heart.style.fontSize="14px";

    heart.style.zIndex="9999";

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

        const x=(event.clientX/window.innerWidth-.5)*10;

        const y=(event.clientY/window.innerHeight-.5)*10;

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
    WINDOW RESIZE
==========================================================*/

window.addEventListener(

    "resize",

    debounce(()=>{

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
    KEYBOARD SHORTCUT
==========================================================*/

document.addEventListener(

    "keydown",

    (event)=>{

        if(event.key==="Enter"){

            openStory();

        }

    }

);


/*==========================================================
    WELCOME MESSAGE
==========================================================*/

console.log(

    "%c❤️ OUR STORY ❤️",

    "color:#ff4d8d;font-size:20px;font-weight:bold;"

);

console.log(

    "%cMade with ❤️ by Shyam",

    "color:#ffffff;font-size:14px;"

);

console.log(

    "%cHome Page Loaded Successfully",

    "color:#7f5af0;font-size:14px;"

);