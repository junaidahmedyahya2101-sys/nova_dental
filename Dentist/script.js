/*==========================================
            LOADING SCREEN
==========================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

        loader.style.transition = "0.8s";

    }

});


/*==========================================
        SCROLL PROGRESS BAR
==========================================*/

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        (scrollTop / docHeight) * 100;

    if(progressBar){

        progressBar.style.width =
        progress + "%";

    }

});


/*==========================================
            STICKY NAVBAR
==========================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 60){

        header.style.background =
        "rgba(5,5,5,.82)";

        header.style.backdropFilter =
        "blur(18px)";

        header.style.boxShadow =
        "0 15px 35px rgba(0,0,0,.35)";

    }

    else{

        header.style.background =
        "transparent";

        header.style.backdropFilter =
        "none";

        header.style.boxShadow =
        "none";

    }

});


/*==========================================
            MOBILE MENU
==========================================*/

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

    menuBtn.classList.toggle("active");

});


document.querySelectorAll(".nav-links a")

.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

        menuBtn.classList.remove("active");

    });

});


/*==========================================
        SMOOTH SCROLL
==========================================*/

document.querySelectorAll('a[href^="#"]')

.forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target =
        document.querySelector(

            this.getAttribute("href")

        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/*==========================================
        ACTIVE NAV LINK
==========================================*/

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const top =
        section.offsetTop - 150;

        const height =
        section.offsetHeight;

        if(pageYOffset >= top){

            current =
            section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(

            link.getAttribute("href")
            ===
            "#" + current

        ){

            link.classList.add("active");

        }

    });

});


/*==========================================
            BACK TO TOP
==========================================*/

const topBtn =
document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 600){

        topBtn.classList.add("show");

    }

    else{

        topBtn.classList.remove("show");

    }

});


topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
/*==========================================
            SCROLL REVEAL
==========================================*/

const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {

    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;

        if (top < windowHeight - 120) {

            element.classList.add("active");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);


/*==========================================
            ANIMATED COUNTERS
==========================================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = +counter.dataset.target;

        const speed = 200;

        let count = 0;

        const update = () => {

            const increment = Math.ceil(target / speed);

            count += increment;

            if (count < target) {

                counter.innerText = count.toLocaleString();

                requestAnimationFrame(update);

            }

            else {

                counter.innerText = target.toLocaleString();

            }

        };

        update();

        counterObserver.unobserve(counter);

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


/*==========================================
            FAQ ACCORDION
==========================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if (faq !== item) {

                faq.classList.remove("active");

                faq.querySelector(".faq-answer").style.maxHeight = null;

            }

        });

        item.classList.toggle("active");

        const answer = item.querySelector(".faq-answer");

        if (item.classList.contains("active")) {

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

        else {

            answer.style.maxHeight = null;

        }

    });

});


/*==========================================
        APPOINTMENT FORM VALIDATION
==========================================*/

const form = document.getElementById("appointmentForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const email = document.getElementById("email").value.trim();

        const treatment = document.getElementById("treatment").value;

        const date = document.getElementById("date").value;

        const time = document.getElementById("time").value;

        if (

            name === "" ||

            phone === "" ||

            email === "" ||

            treatment === "" ||

            date === "" ||

            time === ""

        ) {

            alert("Please fill in all required fields.");

            return;

        }

        const emailPattern =

        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }

        showSuccessMessage();

        form.reset();

    });

}


/*==========================================
        SUCCESS MESSAGE
==========================================*/

function showSuccessMessage() {

    const success = document.createElement("div");

    success.innerHTML = "✅ Appointment request submitted successfully!";

    success.style.position = "fixed";

    success.style.top = "30px";

    success.style.right = "30px";

    success.style.background = "#ffffff";

    success.style.color = "#000";

    success.style.padding = "18px 26px";

    success.style.borderRadius = "12px";

    success.style.boxShadow = "0 20px 50px rgba(0,0,0,.35)";

    success.style.fontWeight = "600";

    success.style.zIndex = "999999";

    success.style.opacity = "0";

    success.style.transition = ".4s";

    document.body.appendChild(success);

    setTimeout(() => {

        success.style.opacity = "1";

    }, 50);

    setTimeout(() => {

        success.style.opacity = "0";

    }, 2800);

    setTimeout(() => {

        success.remove();

    }, 3300);

}


/*==========================================
        BUTTON RIPPLE EFFECT
==========================================*/

const buttons = document.querySelectorAll(".btn-primary");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(

            this.clientWidth,

            this.clientHeight

        );

        circle.style.width = diameter + "px";

        circle.style.height = diameter + "px";

        circle.style.position = "absolute";

        circle.style.borderRadius = "50%";

        circle.style.background =

        "rgba(255,255,255,.45)";

        circle.style.transform = "scale(0)";

        circle.style.left =

        e.offsetX - diameter / 2 + "px";

        circle.style.top =

        e.offsetY - diameter / 2 + "px";

        circle.style.pointerEvents = "none";

        circle.style.animation =

        "ripple .6s linear";

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});
/*==========================================
        PREMIUM CUSTOM CURSOR
==========================================*/

const cursor = document.querySelector(".cursor");

if (cursor) {

    window.addEventListener("mousemove", (e) => {

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    });

    document.querySelectorAll("a, button, .service-card, .doctor-card, .price-card, .gallery-item")
    .forEach(item => {

        item.addEventListener("mouseenter", () => {

            cursor.style.width = "50px";
            cursor.style.height = "50px";
            cursor.style.borderColor = "#ffffff";

        });

        item.addEventListener("mouseleave", () => {

            cursor.style.width = "20px";
            cursor.style.height = "20px";

        });

    });

}


/*==========================================
        MAGNETIC BUTTON EFFECT
==========================================*/

document.querySelectorAll(".btn-primary").forEach(button => {

    button.addEventListener("mousemove", (e) => {

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;

        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.15}px, ${y * 0.15}px)`;

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "";

    });

});


/*==========================================
            CARD TILT EFFECT
==========================================*/

const tiltCards = document.querySelectorAll(

".service-card, .doctor-card, .price-card, .testimonial-card"

);

tiltCards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 14;

        const rotateX = (0.5 - y / rect.height) * 14;

        card.style.transform =

        `perspective(900px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/*==========================================
        GALLERY IMAGE ZOOM
==========================================*/

document.querySelectorAll(".gallery-item img")

.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.12)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});


/*==========================================
        FLOATING HERO STATS
==========================================*/

const stats = document.querySelectorAll(".stat");

stats.forEach((stat, index) => {

    stat.style.animation =

    `float ${3 + index}s ease-in-out infinite`;

});


/*==========================================
        STAGGER SECTION REVEAL
==========================================*/

const revealGroups = document.querySelectorAll(

".services-grid .service-card,\
.team-grid .doctor-card,\
.testimonial-grid .testimonial-card,\
.pricing-grid .price-card"

);

const staggerObserver = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        entry.target.style.opacity = "1";

        entry.target.style.transform =

        "translateY(0)";

    });

},

{

    threshold:0.15

}

);

revealGroups.forEach((card,index)=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    card.style.transition=

    `all .8s ease ${index*0.12}s`;

    staggerObserver.observe(card);

});


/*==========================================
        IMAGE LAZY LOADING
==========================================*/

const lazyImages =

document.querySelectorAll("img");

const imageObserver =

new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(!entry.isIntersecting) return;

        const img=entry.target;

        img.loading="lazy";

        imageObserver.unobserve(img);

    });

});

lazyImages.forEach(img=>{

    imageObserver.observe(img);

});


/*==========================================
        SCROLL SHADOW EFFECT
==========================================*/

window.addEventListener(

"scroll",

()=>{

    document.querySelectorAll(

    ".service-card,.price-card,.doctor-card"

    ).forEach(card=>{

        const rect=card.getBoundingClientRect();

        if(

            rect.top<window.innerHeight-100

        ){

            card.style.boxShadow=

            "0 30px 60px rgba(0,0,0,.35)";

        }

    });

},

{passive:true}

);


/*==========================================
        PERFORMANCE OPTIMIZATION
==========================================*/

let ticking=false;

function updateEffects(){

    ticking=false;
}

window.addEventListener(

"scroll",

()=>{

    if(!ticking){

        requestAnimationFrame(updateEffects);

        ticking=true;

    }

},

{passive:true}

);


/*==========================================
            CONSOLE MESSAGE
==========================================*/

console.log(

"%cNova Dental Website",

"color:#ffffff;background:#000;padding:12px 18px;font-size:18px;font-weight:bold;"

);

console.log(

"%cDesigned with HTML • CSS • Vanilla JavaScript",

"color:#bbbbbb;font-size:13px;"

);


/*==========================================
            END OF FILE
==========================================*/