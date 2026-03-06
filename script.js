const images = [
"https://images.unsplash.com/photo-1586773860418-d37222d8fce3",
"https://images.unsplash.com/photo-1576091160550-2173dba999ef",
"https://images.unsplash.com/photo-1581594693702-fbdc51b2763b"
];

let index = 0;
const hero = document.querySelector(".hero");

document.querySelector(".next").addEventListener("click", () => {
index = (index + 1) % images.length;
hero.style.backgroundImage = `url(${images[index]})`;
});

document.querySelector(".prev").addEventListener("click", () => {
index = (index - 1 + images.length) % images.length;
hero.style.backgroundImage = `url(${images[index]})`;
});