const products=[
["T-shirt with Tape Details",120,"7-4",4.5],
["Skinny Fit Jeans",240,"8",3.5,260,20],
["Checkered Shirt",180,"9",4.5],
["Sleeve Striped T-shirt",130,"10",4.5,160,30],
["Vertical Striped Shirt",212,"7-5",5,232,20],
["Courage Graphic T-shirt",145,"8-1",4],
["Loose Fit Bermuda Shorts",80,"9-1",3],
["Faded Skinny Jeans",210,"10-1",4.5]]
const modal=document.querySelector("dialog"),panel=document.querySelector("#body"),grid=document.querySelector("#items"),moreButton=document.querySelector("#more"),search=document.querySelector("input")
let cart=[]
function photo(n){return '<img class="item" alt="" src="assets/image '+products[n][2]+'.png">'}
function list(query="",sale=false,scroll=true,all=false){
 document.querySelector("nav").classList.remove("open")
 if(scroll){search.value=query;search.parentNode.classList.remove("open")}
 document.querySelector("h2").textContent=query?"SEARCH RESULTS":sale?"ON SALE":all?"SHOP ALL":"NEW ARRIVALS"
 grid.innerHTML=products.map(([name,price,file,rating,old,discount],n)=>{
 if((sale&&!old)||(!sale&&!query&&!all&&n>=4)||!name.toLowerCase().includes(query.toLowerCase().trim()))return ""
 const stars=rating%1?'<img height="18" src="assets/imgFrame'+(rating===3.5?11:10)+'.svg" alt="">':'<span style="color:#ffbd20">'+'★'.repeat(rating)+'</span> '
 return '<button onclick="detail('+n+')">'+photo(n)+name+'<small>'+stars+rating+'/5</small><em>$'+price+(old?' <del>$'+old+'</del> <i>-'+discount+'%</i>':'')+'</em></button>'
 }).join("")||"No matching products."
 grid.scrollLeft=0
 moreButton.textContent=all?"New Arrivals":"View All"
 moreButton.onclick=all?()=>list():showAll
 if(scroll)document.querySelector("article").scrollIntoView()
}
function showAll(){list("",false,true,true)}
function popup(html){panel.innerHTML=html;if(!modal.open)modal.showModal()}
function detail(n){popup(photo(n)+'<h3>'+products[n][0]+' · $'+products[n][1]+'</h3><button class="black" onclick="cart.push('+n+');bag()">Add to cart</button>')}
function bag(){
 document.querySelector("sup").textContent=cart.length||""
 popup('<h3>Your cart</h3>'+(cart.length?cart.map((n,k)=>products[n][0]+' · $'+products[n][1]+' <button onclick="cart.splice('+k+',1);bag()">Remove</button><br>').join("")+'<h3>Total $'+cart.reduce((sum,n)=>sum+products[n][1],0)+'</h3>Demo cart · Checkout unavailable':"Your cart is empty."))
}
function signup(){popup('<h3>Sign up for 20% off</h3>Demo only. No email will be sent.<form><input type="email" required placeholder="Email address"><button class="black">Sign Up</button></form>');panel.querySelector("form").onsubmit=e=>{e.preventDefault();popup("<h3>Signup preview complete</h3>Your email was not saved.")}}
list("",false,false)
