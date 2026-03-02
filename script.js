// ================= CART SYSTEM =================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart(){
localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name,price){
cart.push({name,price});
saveCart();
alert("Added to cart");
}

function updateCartDisplay(){
let items=document.getElementById("cartItems");
let total=document.getElementById("cartTotal");

if(!items) return;

items.innerHTML="";
let sum=0;

cart.forEach((i,index)=>{
sum+=i.price;
items.innerHTML+=
`<li>${i.name} ₹${i.price}
<button onclick="removeItem(${index})">❌</button></li>`;
});

total.textContent=sum;
}

function removeItem(index){
cart.splice(index,1);
saveCart();
updateCartDisplay();
}

window.onload=function(){
updateCartDisplay();
updateNavbar();
showWelcomeUser();
};

// ================= PAYMENT =================

function showPayment(){
if(cart.length===0){alert("Cart empty");return;}
document.getElementById("paymentSection").classList.remove("hidden");
}

function processPayment(){
document.getElementById("loader").classList.remove("hidden");

setTimeout(()=>{
document.getElementById("loader").classList.add("hidden");

generateReceipt();
cart=[];
saveCart();
updateCartDisplay();

},2000);
}

function generateReceipt(){
let receipt=document.getElementById("receipt");
let receiptItems=document.getElementById("receiptItems");
let receiptTotal=document.getElementById("receiptTotal");

receiptItems.innerHTML="";
let total=0;

cart.forEach(i=>{
total+=i.price;
receiptItems.innerHTML+=`<li>${i.name} ₹${i.price}</li>`;
});

receiptTotal.textContent=total;
receipt.classList.remove("hidden");
}

// ================= AUTH SYSTEM =================

function registerUser(e){
e.preventDefault();

let username=document.getElementById("regUsername").value;
let password=document.getElementById("regPassword").value;

localStorage.setItem("user", JSON.stringify({username,password}));

alert("Registration Successful!");
window.location.href="login.html";
}

function loginUser(e){
e.preventDefault();

let username=document.getElementById("loginUsername").value;
let password=document.getElementById("loginPassword").value;

let storedUser=JSON.parse(localStorage.getItem("user"));

if(storedUser && 
storedUser.username===username && 
storedUser.password===password){

localStorage.setItem("loggedInUser", username);
alert("Login Successful!");
window.location.href="index.html";

}else{
alert("Invalid Credentials");
}
}

function logoutUser(){
localStorage.removeItem("loggedInUser");
alert("Logged out successfully");
window.location.href="index.html";
}

function updateNavbar(){
let user=localStorage.getItem("loggedInUser");

let loginLink=document.getElementById("loginLink");
let registerLink=document.getElementById("registerLink");
let logoutLink=document.getElementById("logoutLink");

if(user){
if(loginLink) loginLink.style.display="none";
if(registerLink) registerLink.style.display="none";
if(logoutLink) logoutLink.style.display="inline";
}else{
if(loginLink) loginLink.style.display="inline";
if(registerLink) registerLink.style.display="inline";
if(logoutLink) logoutLink.style.display="none";
}
}

function showWelcomeUser(){
let welcome=document.getElementById("welcomeText");
let user=localStorage.getItem("loggedInUser");

if(welcome && user){
welcome.innerText="Welcome, " + user + " 👋";
}
}

// ================= FEEDBACK =================

function submitFeedback(e){
e.preventDefault();
document.getElementById("feedbackMsg").classList.remove("hidden");
}