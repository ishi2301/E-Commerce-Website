let main = document.querySelector("#products");

async function getProducts() {

        let res = await fetch("https://dummyjson.com/products?limit=194");
        let data = await res.json();

        data.products.forEach((el) => {

            // Card
            let card = document.createElement("div");
            card.className = "card";

            // Image
            let img = document.createElement("img");
            img.src = el.thumbnail;
            img.alt = el.title;

            // Title
            let title = document.createElement("h3");
            title.innerText = el.title;

            // Description
            let desc = document.createElement("p");
            desc.innerText = el.description;

            // Price
            let price = document.createElement("h2");
            price.className = "price";
            price.innerText = "₹" + Math.ceil(el.price);

            // Button
            let btn = document.createElement("button");
            btn.innerText = "Add To Cart";

            btn.onclick = function (e) {

                e.stopPropagation();

                let cart = JSON.parse(localStorage.getItem("cart")) || [];

                cart.push(el);

                localStorage.setItem("cart", JSON.stringify(cart));

                alert("Added To Cart");
            };

            // Product Detail Page
            card.onclick = function () {
                window.location.href = `productDetail.html?id=${el.id}`;
            };

            // Append
            card.append(img, title, desc, price, btn);

            main.append(card);

        });

    } 

getProducts();