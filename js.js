

function loadSection(section) {
 
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.style.display = 'none');

 
  const defaultSection = document.getElementById('defaultSection');
  defaultSection.style.display = 'none';

  
  const selectedSection = document.getElementById(section);
  if (selectedSection) {
      selectedSection.style.display = 'block';
  }
}

let cartItems = [];
let cartCounter = 0;

function openCart() {
    document.getElementById("cartSidebar").classList.add("open");
    updateCartContent();
}

function closeCart() {
    document.getElementById("cartSidebar").classList.remove("open");
}

function addToCart(name, price, imgSrc) {
    let item = {
        name: name,
        price: price,
        imgSrc: imgSrc
    };
    cartItems.push(item);
    cartCounter++;
    document.getElementById("counter").innerText = cartCounter;
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
}

function updateCartContent() {
    let cartContent = document.getElementById("cartContent");
    cartContent.innerHTML = ""; 
    
    cartItems.forEach((item, index) => {
        let cartItemElement = document.createElement("div");
        cartItemElement.classList.add("cart-item");

        
        let itemImg = document.createElement("img");
        itemImg.src = item.imgSrc;

        
        let itemName = document.createElement("p");
        itemName.innerText = item.name;

        let itemPrice = document.createElement("p");
        itemPrice.innerText = item.price;

        
        let removeBtn = document.createElement("span");
        removeBtn.innerText = "remove";
        removeBtn.classList.add("remove-btn");
        removeBtn.onclick = function() {
            removeFromCart(index);
        };

        
        cartItemElement.appendChild(itemImg);
        cartItemElement.appendChild(itemName);
        cartItemElement.appendChild(itemPrice);
        cartItemElement.appendChild(removeBtn);

        cartContent.appendChild(cartItemElement);
    });
}

function removeFromCart(index) {
    cartItems.splice(index, 1);
    cartCounter--;
    document.getElementById("counter").innerText = cartCounter;
    localStorage.setItem('cartItems', JSON.stringify(cartItems)); 
    updateCartContent();
}

window.onload = function() {
    let storedCartItems = JSON.parse(localStorage.getItem('cartItems'));
    if (storedCartItems) {
        cartItems = storedCartItems;
        cartCounter = cartItems.length;
        document.getElementById("counter").innerText = cartCounter;
        updateCartContent();
    }
};

