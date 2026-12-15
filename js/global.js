"use strict";

/*==========================================================
    OUR STORY ❤️
    GLOBAL.JS
==========================================================*/


/*==========================================================
    DOM
==========================================================*/

const body = document.body;

const loader = document.getElementById("loader");

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");


/*==========================================================
    GLOBAL VARIABLES
==========================================================*/

let musicPlaying = false;


/*==========================================================
    RANDOM
==========================================================*/

function random(min, max){

    return Math.random() * (max - min) + min;

}

function randomInt(min, max){

    return Math.floor(

        Math.random() * (max - min + 1)

    ) + min;

}


/*==========================================================
    DEBOUNCE
==========================================================*/

function debounce(callback, delay){

    let timer;

    return (...args)=>{

        clearTimeout(timer);

        timer = setTimeout(()=>{

            callback(...args);

        }, delay);

    };

}


/*==========================================================
    THROTTLE
==========================================================*/

function throttle(callback, delay){

    let waiting = false;

    return (...args)=>{

        if(waiting) return;

        callback(...args);

        waiting = true;

        setTimeout(()=>{

            waiting = false;

        }, delay);

    };

}


/*==========================================================
    LOADER
==========================================================*/

window.addEventListener("load",()=>{

    hideLoader();

});


function hideLoader(){

    if(!loader) return;

    setTimeout(()=>{

        loader.style.opacity="0";

        loader.style.visibility="hidden";

        loader.style.pointerEvents="none";

        setTimeout(()=>{

            loader.remove();

        },700);

    },1800);

}


/*==========================================================
    MUSIC
==========================================================*/

initializeMusic();

function initializeMusic(){

    if(!music || !musicBtn) return;

    music.volume=.35;

    musicBtn.addEventListener(

        "click",

        toggleMusic

    );

}


function toggleMusic(){

    if(music.paused){

        music.play().catch(()=>{});

        musicBtn.classList.add("playing");

        musicPlaying=true;

    }

    else{

        music.pause();

        musicBtn.classList.remove("playing");

        musicPlaying=false;

    }

}


/*==========================================================
    AUTO PLAY AFTER FIRST CLICK
==========================================================*/

document.addEventListener(

    "click",

    ()=>{

        if(!musicPlaying && music){

            music.play().catch(()=>{});

            musicBtn?.classList.add("playing");

            musicPlaying=true;

        }

    },

    {once:true}

);


/*==========================================================
    PAGE FADE IN
==========================================================*/

window.addEventListener("load",()=>{

    if(typeof gsap==="undefined") return;

    gsap.from(

        body,

        {

            opacity:0,

            duration:1

        }

    );

});


/*==========================================================
    PAGE TRANSITION
==========================================================*/

function navigateTo(page){

    if(typeof gsap==="undefined"){

        window.location.href=page;

        return;

    }

    gsap.to(

        body,

        {

            opacity:0,

            duration:.8,

            onComplete(){

                window.location.href=page;

            }

        }

    );

}


/*==========================================================
    RIPPLE EFFECT
==========================================================*/

function createRipple(button,event){

    const ripple=document.createElement("span");

    const rect=button.getBoundingClientRect();

    const size=Math.max(rect.width,rect.height);

    ripple.style.width=size+"px";

    ripple.style.height=size+"px";

    ripple.style.left=(event.clientX-rect.left-size/2)+"px";

    ripple.style.top=(event.clientY-rect.top-size/2)+"px";

    ripple.className="ripple";

    button.appendChild(ripple);

    setTimeout(()=>{

        ripple.remove();

    },600);

}


/*==========================================================
    SMOOTH SCROLL
==========================================================*/

function smoothScroll(target){

    document.querySelector(target)?.scrollIntoView({

        behavior:"smooth"

    });

}


/*==========================================================
    CONSOLE
==========================================================*/

console.log(

    "%c❤️ OUR STORY ❤️",

    "color:#ff4d8d;font-size:20px;font-weight:bold;"

);

console.log(

    "%cGlobal JS Loaded Successfully",

    "color:#7f5af0;font-size:13px;"

);