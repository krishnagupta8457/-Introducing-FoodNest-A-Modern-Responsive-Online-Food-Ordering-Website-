const items = [

/* ===== MEALS (8 items) ===== */
{id:1,name:"Thali",price:199,type:"meal",img:"https://content.jdmagicbox.com/comp/bhubaneshwar/k2/0674px674.x674.220401013250.w2k2/catalogue/pure-veg-meals-by-lunchbox-chandrasekharpur-bhubaneshwar-pure-veg-restaurants-rsotuaxg9y.jpg"},
{id:2,name:"Veg Meal",price:149,type:"meal",img:"https://static.vecteezy.com/system/resources/thumbnails/054/965/281/small/colorful-indian-thali-platter-with-rice-and-curries-photo.jpeg"},
{id:3,name:"Paneer",price:220,type:"meal",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT06uGwqOwPsKLT_j0UOSgjtLMbcBn0Lfyq66WjrVLGWuDbSjXtI-NjaA8&s=10"},
{id:4,name:"Rice thali",price:220,type:"meal",img:"https://thumbs.dreamstime.com/b/indian-thali-26440151.jpg"},
{id:5,name:"South Indian thali",price:220,type:"meal",img:"https://t4.ftcdn.net/jpg/14/72/74/31/360_F_1472743139_bi8mKbosPXCuzDxHxmvgqrR8DXxNOQuV.jpg"},
{id:6,name:"Punjabi thali",price:220,type:"meal",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj4myp2dtggsi77XnOcvOQwAfOWU3qNEQg904Bo7o5VP14b5extDJs3R4&s=10"},
{id:7,name:"Chineese Meal",price:220,type:"meal",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlBrjXtNZ0VIVNuWSkDA3zgtTk_j6BXQ4EmOs0G3JIzl4j7_xLTZ5pu6ae&s=10"},
{id:8,name:"Chicken Meal",price:220,type:"meal",img:"https://media.istockphoto.com/id/477596753/photo/homemade-southern-fried-chicken.jpg?s=612x612&w=0&k=20&c=8b_5KjKmmO34ChsqVZN4-1YlDXyVJNlKh3w6qtVjR88="},

/* ===== JUNK FOOD (8 items) ===== */
{id:9,name:"Pizza",price:299,type:"junk",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-ClWw-BSuyMXVlJYXMQc76rlRTJNO2EyTgaNG5kCkG60oFfhAuy_zUZ4&s=10"},
{id:10,name:"Burger",price:149,type:"junk",img:"https://images.unsplash.com/photo-1550547660-d9450f859349"},
{id:11,name:"Fries",price:99,type:"junk",img:"https://images.unsplash.com/photo-1541592106381-b31e9677c0e5"},
{id:12,name:"Hot Dog",price:120,type:"junk",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbTSKAh7JhcQK4WNG-AWJ-6hJ7Wkh1q9-BKll8_IVTckYcsQ5QZiph56A&s=10"},
{id:13,name:"Sandwich",price:130,type:"junk",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5u958mkGNMjSGYltaYxxj0PWKSyzS5uqT-rJ-kDdrNMrV80fP2XfHGR0&s=10"},
{id:14,name:"Noodles",price:140,type:"junk",img:"https://images.unsplash.com/photo-1585032226651-759b368d7246"},
{id:15,name:"Pasta",price:199,type:"junk",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUuJHkkhmyS7yuE-p2P_PGAuYb2uSeUeegOozb8Uft8Ti5PHfGxs42_WdR&s=10"},
{id:16,name:"Tacos",price:170,type:"junk",img:"https://www.shutterstock.com/image-photo/healthy-simple-mexican-tacos-meat-260nw-2466683611.jpg"},

/* ===== HEALTHY (7 items) ===== */
{id:17,name:"Salad",price:120,type:"healthy",img:"https://images.unsplash.com/photo-1550304943-4f24f54ddde9"},
{id:18,name:"Fruit Bowl",price:130,type:"healthy",img:"https://media.istockphoto.com/id/478098835/photo/bowl-of-fresh-fruit.jpg?s=612x612&w=0&k=20&c=NNLsny7ZeOpka5LY0E9NvzMKCRyaw4MJsKJErgiXNnw="},
{id:19,name:"Oats",price:100,type:"healthy",img:"https://t4.ftcdn.net/jpg/04/59/98/09/360_F_459980921_nPDgi1TBqltzGNikLFUN5NO80uWnGk3T.jpg"},
{id:20,name:"Smoothie Bowl",price:160,type:"healthy",img:"https://media.istockphoto.com/id/2147576082/photo/homemade-healthy-berry-smoothie-bowl.jpg?s=612x612&w=0&k=20&c=BdAWTj8dQgndGtxfHR789HhnliQOPKuqchdflHBS7pY="},
{id:21,name:"Grilled Chicken",price:220,type:"healthy",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsmgcExLFZ4Yr9Bd7ljyv813kdG3H8zgAgVOUaa0sGlfj7kaTAjlYHW8Q&s=10"},
{id:22,name:"Boiled Veggies",price:110,type:"healthy",img:"https://static.toiimg.com/thumb/58624208.cms?width=1200&height=900"},
{id:23,name:"Sprouts",price:90,type:"healthy",img:"https://media.gettyimages.com/id/1220390518/photo/vegan-super-sandwich-served-with-sprouts.jpg?s=612x612&w=gi&k=20&c=HvqRhp84co_veE0czfNtSr4hDF1O-1X1NLtd1pQj-yM="},

/* ===== DRINKS (8 items) ===== */
{id:24,name:"Coffee",price:120,type:"drink",img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93"},
{id:25,name:"Juice",price:80,type:"drink",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKHsrVR0NHQiqwi0b3ZMCulRvZ8OM8mZd4GAWsSgW1YbFTRvpVe31oHb0Z&s=10"},
{id:26,name:"Milkshake",price:150,type:"drink",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmo_wmV3H678AV7AFa8VEfS4VBmA8RJjKmj8N20J3DP6iKUMs6iMgb3ks&s=10"},
{id:27,name:"Cold Drink",price:60,type:"drink",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg6RKx-KX3TuDc7etoReCqfJyBJbGEuXglG-UutpUqQZsDRuQ49q_f1JM&s=10"},
{id:28,name:"Lemonade",price:70,type:"drink",img:"https://media.istockphoto.com/id/537228258/photo/mason-jar-glasses-of-homemade-lemonade-on-rustic-wood.jpg?s=612x612&w=0&k=20&c=Cb8WMSL5djmvT1Ob3ROTC43BBKWDZ_wlWuaSYvbVw3Q="},
{id:29,name:"Green Tea",price:90,type:"drink",img:"https://img.magnific.com/premium-photo/cups-green-tea-table-wooden-background_55883-7357.jpg?semt=ais_hybrid&w=740&q=80"},
{id:30,name:"Mocktail",price:180,type:"drink",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUt7Rus9j1eMTTMOEGrKAPmSYVqgJIICJ9lKfNdVBwO0ZU-TUAuFsCje06&s=10"},
{id:31,name:"Energy Drink",price:140,type:"drink",img:"https://images.unsplash.com/photo-1677177751361-0416255ff002?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZW5lcmd5JTIwZHJpbmt8ZW58MHx8MHx8fDA%3D"}

];

let cart = [];

/* LOAD */
function loadItems(list){
 let menu=document.getElementById("menu");
 menu.innerHTML="";

 list.forEach(item=>{
  menu.innerHTML+=`
   <div class="card">
    <img src="${item.img}">
    <h3>${item.name}</h3>
    <p>₹${item.price}</p>
    <button onclick="addToCart(${item.id})">Add</button>
   </div>`;
 });
}

loadItems(items);

/* ADD */
function addToCart(id){
 let item = items.find(i=>i.id===id);
 cart.push(item);
 document.getElementById("count").innerText=cart.length;
}

/* CART */
function openCart(){
 document.getElementById("cart").classList.add("open");

 let html="",total=0;
 cart.forEach((item,i)=>{
  html+=`<p>${item.name} ₹${item.price}
  <button onclick="removeItem(${i})">❌</button></p>`;
  total+=item.price;
 });

 document.getElementById("cartItems").innerHTML=html;
 document.getElementById("total").innerText=total;
}

function removeItem(i){
 cart.splice(i,1);
 openCart();
 document.getElementById("count").innerText=cart.length;
}

function closeCart(){
 document.getElementById("cart").classList.remove("open");
}

/* FILTER */
function filterType(type){
 if(type==="all") loadItems(items);
 else loadItems(items.filter(i=>i.type===type));
}

/* SEARCH */
function searchFood(){
 let val=document.getElementById("search").value.toLowerCase();
 loadItems(items.filter(i=>i.name.toLowerCase().includes(val)));
}

/* CHECKOUT */
function checkout(){
 alert("Order placed!");
 cart=[];
 document.getElementById("count").innerText=0;
 closeCart();
}

/* DARK MODE */
function toggleDark(){
 document.body.classList.toggle("dark");
}

/* SLIDER */
let imgs=[
 "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
 "https://images.unsplash.com/photo-1550547660-d9450f859349",
 "https://images.unsplash.com/photo-1577805947697-89e18249d767"
];

let i=0;
setInterval(()=>{
 document.getElementById("sliderImg").src=imgs[i];
 i=(i+1)%imgs.length;
},3000);