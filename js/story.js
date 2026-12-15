"use strict";

/*==========================================================
    OUR STORY ❤️
    STORY.JS
==========================================================*/


/*==========================================================
    DOM
==========================================================*/

const storyHero = document.querySelector(".story-hero");

const timelineItems = document.querySelectorAll(".timeline-item");

const nextButton = document.getElementById("nextPage");

const starsContainer = document.getElementById("stars");

const heartsContainer = document.getElementById("floatingHearts");

const shootingContainer = document.getElementById("shootingStars");

const moon = document.querySelector(".moon");


/*==========================================================
    PAGE INIT
==========================================================*/

window.addEventListener("DOMContentLoaded",()=>{

    initializeStory();

});


function initializeStory(){

    createStars(180);

    initializeHero();

    initializeTimeline();

    initializeNavigation();

}


/*==========================================================
    HERO ANIMATION
==========================================================*/

function initializeHero(){

    if(typeof gsap==="undefined") return;

    const tl = gsap.timeline();

    tl.from(".badge",{

        opacity:0,

        y:-30,

        duration:.6

    })

    .from(".story-hero h2",{

        opacity:0,

        y:40,

        duration:.7

    },"-=.3")

    .from(".story-hero h1",{

        opacity:0,

        y:40,

        duration:.8

    },"-=.4")

    .from(".story-hero p",{

        opacity:0,

        y:30,

        duration:.7

    },"-=.4");

}


/*==========================================================
    TIMELINE
==========================================================*/

function initializeTimeline(){

    if(typeof gsap==="undefined") return;

    timelineItems.forEach(item=>{

        gsap.from(

            item,

            {

                scrollTrigger:item,

                opacity:0,

                y:80,

                duration:.8

            }

        );

    });

}


/*==========================================================
    STARS
==========================================================*/

function createStars(total){

    if(!starsContainer) return;

    const fragment=document.createDocumentFragment();

    for(let i=0;i<total;i++){

        const star=document.createElement("span");

        star.className="star";

        const size=random(1,3);

        star.style.width=size+"px";

        star.style.height=size+"px";

        star.style.left=random(0,100)+"%";

        star.style.top=random(0,100)+"%";

        star.style.animationDuration=random(2,5)+"s";

        star.style.animationDelay=random(0,5)+"s";

        fragment.appendChild(star);

    }

    starsContainer.appendChild(fragment);

}


/*==========================================================
    HERO FLOAT
==========================================================*/

if(typeof gsap!=="undefined"){

    gsap.to(".story-hero .glass-card",{

        y:-10,

        repeat:-1,

        yoyo:true,

        duration:3,

        ease:"sine.inOut"

    });

}

console.log("✅ Story JS Part 1 Loaded");
/*==========================================================
    OUR STORY ❤️
    STORY.JS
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

    setInterval(createHeart,1000);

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

    if(typeof gsap==="undefined") return;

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
    PARALLAX
==========================================================*/

function initializeParallax(){

    document.addEventListener(

        "mousemove",

        throttle((event)=>{

            const mouseX=(event.clientX/window.innerWidth)-0.5;

            const mouseY=(event.clientY/window.innerHeight)-0.5;

            if(moon && typeof gsap!=="undefined"){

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

        },16)

    );

}


/*==========================================================
    TIMELINE HOVER
==========================================================*/

timelineItems.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        if(typeof gsap==="undefined") return;

        gsap.to(item.querySelector(".glass-card"),{

            scale:1.03,

            duration:.3

        });

    });

    item.addEventListener("mouseleave",()=>{

        if(typeof gsap==="undefined") return;

        gsap.to(item.querySelector(".glass-card"),{

            scale:1,

            duration:.3

        });

    });

});


/*==========================================================
    NEXT BUTTON HOVER
==========================================================*/

if(nextButton){

    nextButton.addEventListener("mouseenter",()=>{

        if(typeof gsap==="undefined") return;

        gsap.to(nextButton,{

            scale:1.05,

            duration:.3

        });

    });

    nextButton.addEventListener("mouseleave",()=>{

        if(typeof gsap==="undefined") return;

        gsap.to(nextButton,{

            scale:1,

            duration:.3

        });

    });

}

console.log("✅ Story JS Part 2 Loaded");
/*==========================================================
    OUR STORY ❤️
    STORY.JS
    PART 3
    Final Interactions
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

    if(typeof gsap==="undefined") return;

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
    STARS PARALLAX
==========================================================*/

document.addEventListener(

    "mousemove",

    throttle((event)=>{

        if(typeof gsap==="undefined") return;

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
    NEXT PAGE
==========================================================*/

if(nextButton){

    nextButton.addEventListener(

        "click",

        ()=>{

            if(typeof gsap==="undefined"){

                window.location.href="forever.html";

                return;

            }

            gsap.to(

                ".story-hero",

                {

                    opacity:0,

                    y:-50,

                    duration:.6

                }

            );

            gsap.to(

                "body",

                {

                    opacity:0,

                    duration:.8,

                    delay:.2,

                    onComplete(){

                        window.location.href="forever.html";

                    }

                }

            );

        }

    );

}


/*==========================================================
    ENTER KEY SUPPORT
==========================================================*/

document.addEventListener(

    "keydown",

    (event)=>{

        if(event.key==="Enter" && nextButton){

            nextButton.click();

        }

    }

);


/*==========================================================
    WINDOW RESIZE
==========================================================*/

window.addEventListener(

    "resize",

    debounce(()=>{

        if(typeof gsap==="undefined") return;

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

        document.body.style.filter=

            document.hidden

            ? "brightness(.9)"

            : "brightness(1)";

    }

);


/*==========================================================
    CONSOLE
==========================================================*/

console.log(

    "%c❤️ OUR STORY ❤️",

    "color:#ff4d8d;font-size:20px;font-weight:bold;"

);

console.log(

    "%cStory Page Loaded Successfully",

    "color:#7f5af0;font-size:14px;"

);

console.log(

    "%cMade with ❤️ by Shyam",

    "color:#ffffff;font-size:14px;"

);