gsap.registerPlugin(TextPlugin,ScrollTrigger);
// hero section
const text1 = document.querySelector(".hero>h1");
gsap.to(text1,{
    delay:2,
    duration:1,
    text: "Elevate Every Step"
})

const text2 = document.querySelector(".hero>p");
gsap.to(text2,{
    delay:4,
    duration:2,
    text: "Premium minimalist footwear designed for modern life and lasting comfort"
})

// items 
gsap.to(".cards",{
    rotate:360,
    duration :2,
    scrollTrigger:{
        trigger: ".cards",
        start:"top 85%",end:"bottom 55%",
        scrub:0.4,
        toggleActions:"restart none none none",
        markers:false
    }
});

const text3 = document.querySelector(".parallex>h2");
gsap.to(text3,{
    duration:1,
    text:"Crafted Without Compromise.",
    ease:"none",
    scrollTrigger:{
        trigger: text3,
        start:"top 85%",end:"bottom 55%",
        scrub:0.4,
        toggleActions:"restart none none none",
    }
});

gsap.fromTo(".boxs", 
    // 1. Starting values (replacing your first tween)
    { 
        x: "-200%" 
    }, 
    // 2. Ending values and ScrollTrigger settings
    {
        x: "0%",
        duration: 5,
        stagger:10,
        scrollTrigger: {
            trigger: ".boxs",
            start: "top 55%",
            end: "bottom 35%",
            scrub: 0.4,
            // Note: toggleActions removed because it conflicts with scrub
        }
    }
);

