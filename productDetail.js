let urlData = new URLSearchParams(window.location.search);

let id = urlData.get("id");

let main = document.querySelector("#product");

async function productFetch(){

    let res = await fetch("https://dummyjson.com/products/" + id);

    let product = await res.json();

    let image = document.createElement("img");
    image.src = product.thumbnail;

    let details = document.createElement("div");
    details.className = "details";

    let title = document.createElement("h1");
    title.innerText = product.title;

    let desc = document.createElement("p");
    desc.innerText = product.description;

    let price = document.createElement("h2");
    price.innerText = "Price : ₹" + Math.ceil(product.price);

    let rating = document.createElement("h3");
    rating.innerText = "Rating : " + product.rating;

    let brand = document.createElement("h3");
    brand.innerText = "Brand : " + product.brand;

    let category = document.createElement("h3");
    category.innerText = "Category : " + product.category;

    let stock = document.createElement("h3");
    stock.innerText = "Stock : " + product.stock;

    let btn = document.createElement("button");
    btn.innerText = "Add To Cart";

    btn.onclick = function(){

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Added To Cart");

    };

    let cartBtn = document.createElement("button");
    cartBtn.innerText = "Go To Cart";

    cartBtn.style.marginLeft = "15px";

    cartBtn.onclick = function(){
        window.location.href = "cart.html";
    };

    details.append(title, desc, price, rating, brand, category, stock, btn, cartBtn);

    main.append(image, details);

}

productFetch();