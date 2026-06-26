// Website Loaded

console.log("Digital Byte Solutions Website Loaded");


// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function (e) {

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior: "smooth"

});

});

});


// Navbar Active Link

const links = document.querySelectorAll("nav ul li a");

links.forEach(link => {

link.addEventListener("click", () => {

links.forEach(item => item.classList.remove("active"));

link.classList.add("active");

});

});


// Card Animation

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

card.addEventListener("mouseenter", () => {

card.style.transform = "translateY(-10px)";

});

card.addEventListener("mouseleave", () => {

card.style.transform = "translateY(0px)";

});

});


// Welcome Message

window.onload = function(){

console.log("Welcome To Digital Byte Solutions");

};

let pdfLink = "";
let action = "";

function openForm(link,type){

pdfLink = link;

action = type;

document.getElementById("leadForm").style.display="flex";

}

function submitForm(){

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let phone=document.getElementById("phone").value.trim();

if(name=="" || email=="" || phone==""){

alert("Please Fill All Details");

return;

}

document.getElementById("leadForm").style.display="none";

if(action=="view"){

window.open(pdfLink,"_blank");

}

if(action=="download"){

const a=document.createElement("a");

a.href=pdfLink;

a.download="";

document.body.appendChild(a);

a.click();

document.body.removeChild(a);

}

}

particlesJS("particles-js", {

"particles":{

"number":{

"value":100

},

"color":{

"value":"#00d9ff"

},

"shape":{

"type":"circle"

},

"opacity":{

"value":0.5

},

"size":{

"value":3

},

"line_linked":{

"enable":true,

"distance":150,

"color":"#00d9ff",

"opacity":0.3,

"width":1

},

"move":{

"enable":true,

"speed":2

}

}

});