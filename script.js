gsap.registerPlugin(ScrollTrigger);

const locoScroll = new LocomotiveScroll({
    el: document.querySelector(".main"),
    smooth: true,
    lerp:0.08
});

locoScroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy(".main", {
    scrollTop(value) {
        return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
        return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
    },
    pinType: document.querySelector(".main").style.transform ? "transform" : "fixed"
});

ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
ScrollTrigger.refresh();

function loader() {
    var tl = gsap.timeline();

    tl.from(".loader svg path",{
        opacity:0,
        stagger:0.4,
        delay:0.5,
    })
    
    tl.to(".loader",{
            y:"-100%",
            duration:0.7,
        ease: "power1.in",

    })
    tl.from(".nav",{
        y:-10,
        opacity:0,
        duration:0.5
    })
    
    tl.from(".page1 span",{
        y:250,
        delay:0.4,
        duration:0.5,
        opacity:0,
        stagger: 0.2
    },"-=0.8")
}

function videoHover() {
    var vid = document.querySelector(".page2 .overlay");
    vid.addEventListener("mouseenter",function() {
        gsap.to(".page2 .cursor",{
            scale: 1,
            opacity: 1
        })
        gsap.to(".page2 video",{
            opacity:0.5
        })
        gsap.to(".page2 .text",{
            opacity:0
        })
    })
    vid.addEventListener("mousemove",function (e) {
        gsap.to(".page2 .cursor",{
            x: e.layerX - 60,
            y: e.layerY - 60,
            duration: 1,
            ease: "power4.out"
        })
    })
    vid.addEventListener("mouseleave",function(){
        gsap.to(".page2 .cursor",{
            scale:0,
            opacity:0
        })
        gsap.to(".page2 video",{
            opacity:0
        })
        gsap.to(".page2 .text",{
            opacity:1
        })
    })
}

function cardEffect(params) {
    var card = document.querySelectorAll(".page3 .card");
    card.forEach((card)=>{
        card.addEventListener("mouseenter",function(){
            gsap.to(card,{
                height:250
            })
            gsap.to(".page3 .card .prods",{
                display: "flex",
                opacity:1,
                y:0
            })
        })
        card.addEventListener("mouseleave",function(){
            gsap.to(card,{
                height:50
            })
            gsap.to(".page3 .card .prods",{
                display: "none",
                opacity:0,
                y:-20
            })
        })
    })
}

function mouseFollow() {
    // page 3
    var img = document.querySelector(".page3 .overlay");
    img.addEventListener("mouseenter",function(){
        gsap.to(".page3 .mousefollow",{
            opacity:1,
            scale:1,
            duration:1
        })
    })
    img.addEventListener("mousemove",function(e){
        gsap.to(".page3 .mousefollow",{
            x: e.clientX - 200,
            y: e.clientY - 200,
            ease: "power4.out",
            duration:5
        })
    })
    img.addEventListener("mouseleave",function(){
        gsap.to(".page3 .mousefollow",{
            opacity:0,
            scale:0,
            duration:1
        })
    })
    
    var product = document.querySelectorAll(".page4 .overlay");
    var mouse = document.querySelectorAll(".page4 .mousefollow");
    
    product.forEach((product,i)=>{
        product.addEventListener("mouseenter",function(){
            gsap.to(mouse[i],{
                opacity:1,
                scale:1,
                duration:0.5,
                ease: "power4.out"
            })
        })
        product.addEventListener("mousemove",function(e){
            console.log(e);
            gsap.to(mouse[i],{
                x: e.layerX - 100,
                y: e.layerY - 100,
                ease: "power4.out",
                duration:1.5
            })
        })
        product.addEventListener("mouseleave",function(){
            gsap.to(mouse[i],{
                opacity:0,
                scale:0,
                duration:0.5,
                ease: "power4.out"
            })
        })
    })
}

// message data
var data = [
    {name:"m/User001",Message:"Great people, great cause, and absolutely great for the environment."},
    {name:"m/User002",Message:"Blown away by the quality of the food and presentation."},
    {name:"m/User003",Message:"Great people, great cause, and absolutely great for the environment."},
    {name:"m/User004",Message:"Blown away by the quality of the food and presentation."},
    {name:"m/User005",Message:"Great people, great cause, and absolutely great for the environment."},
    {name:"m/User006",Message:"Blown away by the quality of the food and presentation."},
    {name:"m/User001",Message:"Great people, great cause, and absolutely great for the environment."},
    {name:"m/User002",Message:"Blown away by the quality of the food and presentation."},
    {name:"m/User003",Message:"Great people, great cause, and absolutely great for the environment."},
    {name:"m/User004",Message:"Blown away by the quality of the food and presentation."},
    {name:"m/User005",Message:"Great people, great cause, and absolutely great for the environment."},
    {name:"m/User006",Message:"Blown away by the quality of the food and presentation."},
]


function message() {
    //users
    var clutter = "";

    data.forEach((data,idx)=>{
        clutter += `
        <div class="user msg" id ="${idx}">
            <div class="cir msg" id="${idx}"></div>
            <div class="name msg" id="${idx}">${data.name}</div>
        </div>
        `;
    })
    
    document.querySelector(".page5 .top").innerHTML = clutter;
    var top = document.querySelector(".page5 .top");

    // default message
    var n = 0;
    var message = data[n].Message;

    // splitting into spans
    var word = message.split(" ");
    var clutter = "";
    word.forEach((word)=>{
        clutter += `<span><span class = "in">${word}</span></span>` +" ";
    })
    // console.log(clutter);
    document.querySelector(".page5 .message h3").innerHTML = clutter;

    // Displaying message
    top.addEventListener("click",function(e){
        // console.log(e.target.id);
        if (e.target.classList.contains("msg") && n != e.target.id){
            // out animation
            gsap.fromTo(".page5 .message h3 .in",{
                    opacity: 1,
                    y:0
            }
            ,{
                opacity:0,
                y:-50,
                stagger:0.03,
                duration:0.3,
                onComplete: function () {
                    // updating new message
                    n = e.target.id;
                    var message = data[n].Message;
                    
                    // splitting into spans
                    var word = message.split(" ");
                    var clutter = "";
                    
                    word.forEach((word)=>{
                        clutter += `<span><span class = "in">${word}</span></span>` +" ";
                    })
                    // console.log(clutter);
                    document.querySelector(".page5 .message h3").innerHTML = clutter;
    
                    // in animation
                    gsap.fromTo(".page5 .message h3 .in",{
                            opacity: 0,
                            y:50
                    }
                    ,{
                        opacity:1,
                        y:0,
                        stagger:0.03,
                        duration:0.3
                    })
                }
            })
        }
    })
}


loader();
videoHover();
cardEffect();
mouseFollow();
message();








gsap.to(".nav .left svg",{
    y:-87.5,
    scrollTrigger:{
        trigger:".nav .left svg",
        scroller: ".main",
        // markers:true,
        start:"top 0",
        end:"top -7%",
        scrub:true
    }
})

gsap.to(".nav .right .links h4",{
    y:-10,
    opacity:0,
    display:"none",
    stagger:0.1,
    scrollTrigger:{
        trigger:".nav .right .links",
        scroller: ".main",
        // markers:true,
        start:"top 0",
        end:"top -7%",
        scrub:true
    }
})