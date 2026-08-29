const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
});

function firstPageAnim(){
    var tl = gsap.timeline();

    tl.from("#nav", {
        y: '-10',
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOUt
    })
    .to(".boundingelem", {
        y: 0,
        ease: Expo.easeInOUt,
        duration: 2,
        delay: -1,
        stagger: .2
    })
    .from("#herofooter", {
        y: '-10',
        opacity: 0,
        duration: 1.5,
        delay: -1,
        ease: Expo.easeInOUt
    })
}

function circleChaptaKaro(){
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;

    window.addEventListener("mousemove", function(dets){
        var xdiff = dets.clientX - xprev;
        var ydiff = dets.clientY - yprev;

        xprev = dets.clientX;
        yprev = dets.clientY;

        xscale = gsap.utils.clamp(.8, 1.2, xdiff);
        yscale =  gsap.utils.clamp(.8, 1.2, ydiff);

        circleMouseFollower(xscale, yscale)
    });
}

function circleMouseFollower(xscale, yscale){
    window.addEventListener("mousemove", function(dets){
        document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`
    });
}

circleChaptaKaro();
circleMouseFollower();
firstPageAnim();


document.querySelectorAll(".elem").forEach(function (elem) {
    const img = elem.querySelector("img");

    elem.addEventListener("mouseenter", function () {
        gsap.to(img, {
            opacity: 1,
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
        });
    });

    elem.addEventListener("mouseleave", function () {
        gsap.to(img, {
            opacity: 0,
            scale: 0.95,
            duration: 0.2,
            ease: "power2.out"
        });
    });

    elem.addEventListener("mousemove", function (dets) {
        const rect = elem.getBoundingClientRect();
        const x = dets.clientX - rect.left;
        const y = dets.clientY - rect.top;

        gsap.to(img, {
            x: x - rect.width / 2,
            y: y - rect.height / 2,
            duration: 0.15,
            ease: "power2.out"
        });
    });
});