// Paste your song's YouTube link here
const SONG = "https://youtu.be/pliJDws_Cyw?si=sKHjNX_uOJO8PgTy";

const id = SONG.match(/(?:v=|youtu\.be\/)([\w-]{11})/);
if (id) document.getElementById("video").src =
    `https://www.youtube.com/embed/${id[1]}?loop=1&playlist=${id[1]}`;

const months = [
    ["January", "Just a boy who is focusing on career and he don't loved by anyone. he just want love because he never get it by anyone."],
    ["February", "A girl who also wants love but she never get it. it was the month of her special day her bday. she is very innocent and kind."],
    ["March", "A month where we meet first time because of mutual friend. she and him never planned to talk with eachother but some dare makes us talk with eachother."],
    ["April", "In april we first time go temple together and we clicked our first pic. we talked about eachother life and we know eachother."],
    ["May", "In short time we are everyday routine of eachother. we are bestfriend and talk with eachother everyday about everyday life."],
    ["June", "Now we are very close to eachother. we sharing eachother's top secret and we are comfortable with eachother"],
    ["July", "We statrted like eachother secretly and we goes to more dates like cafe or temple. we are happy and we know all things aout eachother."],
    ["August", "We never planned about that but maybe it's a god's plan because we need eachother that time.but it was best thing happened to our life."],
    ["September", "We confessd that we like eachother and now we goes to more dates like cafes or movies etc. and this was the month when i proposed her."],
    ["October", "October a month when we are finally in relationship and we are very happy. in this month we enjoyed too much! We go to navratri garba, we clicked many pics."],
    ["November", "We are in love with eachother. we started dreaming our life with eachother, we shared our together dreams and this month is full of love and happiness."],
    ["December", "And here we are at end of 2026. we chose eachother this year and we are moving to next year with same person and same love. may we stay together forever and get married. Happy new year to us."]
];

const box = document.getElementById("months");
months.forEach(([name, text], i) => {
    box.innerHTML += `<div class="month ${i % 2 ? "flip" : ""}">
    <h4>${name}</h4><img src="images/${i + 1}.jpg" alt="${name}"><p>${text}</p></div>`;
});

// hide all month text at the start
document.querySelectorAll(".month p").forEach(p => {
    p.dataset.text = p.textContent;
    p.style.visibility = "hidden";
});

function typeText(p) {
    const text = p.dataset.text;
    let n = 0;
    const timer = setInterval(() => {
        n++;
        // the untyped part stays invisible, so the layout doesn't jump
        p.innerHTML = text.slice(0, n) +
            `<span style="visibility:hidden">${text.slice(n)}</span>`;
        p.style.visibility = "visible";
        if (n >= text.length) clearInterval(timer);
    }, 30); // typing speed: smaller = faster
}

// start when a month scrolls into view
const watcher = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    watcher.unobserve(e.target);
    e.target.classList.add("show");
    typeText(e.target.querySelector("p"));
}), { threshold: 0.6 });
document.querySelectorAll(".month").forEach(m => watcher.observe(m));

const ring = document.getElementById("ring");

// CHANGE THE NAMES HERE (clockwise from the top)
const ringPics = ["r1.jpg", "r2.jpg", "r3.jpg", "r4.jpg", "r5.jpg", "r6.jpg", "r7.jpg", "r8.jpg"];

ringPics.forEach((name, i) => {
    const angle = (i * 45 - 90) * Math.PI / 180;
    const img = document.createElement("img");
    img.src = "images/" + name;
    img.alt = name;
    img.style.left = 50 + 39 * Math.cos(angle) + "%";
    img.style.top = 50 + 39 * Math.sin(angle) + "%";
    ring.appendChild(img);
});