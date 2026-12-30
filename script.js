// EDIT THIS FILE to add posters, products and links. Leave "" until you have one.
const SITE = {
  posters: [ // image example: "assets/images/planner.jpg"
    {title:"2027 Planner", category:"Planners", image:"assets/images/planner.jpg", link:"assets/downloads/Sweet_as_Honey_2027_Planner.pdf"},
    {title:"Old Testament Tracker", category:"Trackers", image:"assets/images/old-testament.jpg", link:"assets/downloads/Bible_Verse_Builder_OT.pdf"},
    {title:"New Testament Tracker", category:"Trackers", image:"assets/images/new-testament.jpg", link:"assets/downloads/Bible_Verse_Builder_NT.pdf"},
    {title:"Verse poster", category:"Verse Art", image:"", link:""},
    {title:"Prayer journal page", category:"Planners", image:"", link:""},
    {title:"Scripture wallpaper", category:"Verse Art", image:"", link:""}
  ],
  finds: [
    {title:"Your first find", text:"Add a short, honest note about why you recommend it.", image:"", link:""},
    {title:"Your second find", text:"Add the product description here.", image:"", link:""},
    {title:"Your third find", text:"Add the product description here.", image:"", link:""}
  ],
  ideas: ["Pick one verse and letter it by hand.","Colour one hexagon after today’s chapter.","Write three things you’re thankful for.","Turn a favourite psalm into a phone wallpaper.","Share an encouraging verse with a friend."],
  social: [
    {name:"Pinterest", link:""},
    {name:"Instagram", link:""},
    {name:"Email", link:""} // use "mailto:you@example.com"
  ]
};
// Reusable building blocks
function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}
function art(item) {
  return item.image ? el("img", {className:"art", src:item.image, alt:item.title, loading:"lazy"})
                    : el("div", {className:"art"}, "Your design here");
}
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t.timer); t.timer = setTimeout(() => t.classList.remove("show"), 2200);
}
function linkButton(label, url, cls = "btn") {
  if (url) return el("a", {className:cls, href:url, textContent:label, target:"_blank", rel:"noopener sponsored"});
  return el("button", {className:cls, textContent:label, onclick:() => toast("Link coming soon")});
}
const $ = id => document.getElementById(id);
const categories = ["All", ...new Set(SITE.posters.map(p => p.category))];

function openPoster(p) {
  $("viewBody").replaceChildren(art(p), el("h3", {textContent:p.title}), linkButton("Get this design", p.link, "btn solid"), " ");
  $("viewer").showModal();
}
function showCategory(name) {
  [...$("filters").children].forEach(b => b.setAttribute("aria-pressed", b.textContent === name));
  $("gallery").replaceChildren(...SITE.posters.filter(p => name === "All" || p.category === name).map(p =>
    el("button", {className:"card", onclick:() => openPoster(p)}, art(p), el("h3", {textContent:p.title}), el("small", {textContent:p.category}))));
}
categories.forEach(c => $("filters").append(el("button", {className:"btn", textContent:c, onclick:() => showCategory(c)})));
showCategory("All");

categories.slice(1).forEach(c => $("themes").append(el("button", {onclick:() => { showCategory(c); $("collection").scrollIntoView(); }}, c, el("span", {textContent:"→"}))));
SITE.finds.forEach(f => $("findList").append(el("article", {className:"find"}, art(f), el("h3", {textContent:f.title}), el("p", {textContent:f.text}), linkButton("View product", f.link))));
SITE.social.forEach(s => $("social").append(linkButton(s.name, s.link)));

let idea = 0;
const nextIdea = () => { $("idea").textContent = SITE.ideas[idea++ % SITE.ideas.length]; };
$("shuffle").onclick = nextIdea; nextIdea();

$("close").onclick = () => $("viewer").close();
const setMenu = open => { $("links").classList.toggle("open", open); $("menu").setAttribute("aria-expanded", open); };
$("menu").onclick = () => setMenu(!$("links").classList.contains("open"));
$("links").onclick = () => setMenu(false);

$("home").onpointermove = e => {
  $("stack").style.setProperty("--x", e.clientX / innerWidth - .5);
  $("stack").style.setProperty("--y", e.clientY / innerHeight - .5);
};
const seen = new IntersectionObserver(list => list.forEach(x => x.isIntersecting && x.target.classList.add("in")), {threshold:.05});
document.querySelectorAll("section h2, .split, .finds, .about p").forEach(n => { n.classList.add("reveal"); seen.observe(n); });

// A little gold sparkle when a solid button or filter is clicked
addEventListener("click", e => {
  if (!e.target.closest(".solid, .chips .btn") || !e.clientX || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 8; i++) {
    const s = el("i", {className:"sparkle"});
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(i * .785) * 40}px;--dy:${Math.sin(i * .785) * 40}px`;
    document.body.append(s); setTimeout(() => s.remove(), 700);
  }
});

$("surprise").onclick = () => openPoster(SITE.posters[Math.floor(Math.random() * SITE.posters.length)]);
