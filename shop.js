let allProducts = [];

async function getProducts(){

    let response =
    await fetch("https://dummyjson.com/products");

    let data = await response.json();

    allProducts = data.products;

    showCategories();

    displayProducts(allProducts);
}

function showCategories(){

    let categories =
    [...new Set(allProducts.map(
        item => item.category
    ))];

    let select =
    document.getElementById("categoryList");

    categories.forEach(cat=>{

        let option =
        document.createElement("option");

        option.value = cat;
        option.textContent = cat;

        select.appendChild(option);
    });
}

function displayProducts(products){

    let grid =
    document.getElementById("productsGrid");

    grid.innerHTML = "";

    products.forEach(product=>{

        grid.innerHTML += `
        <div class="item-card">

            <img src="${product.thumbnail}">

            <div class="item-info">

                <h3>
                <a href="details.html?id=${product.id}">
                ${product.title}
                </a>
                </h3>

                <p>${product.category}</p>

                <p class="price">
                $${product.price}
                </p>

            </div>

        </div>`;
    });
}

function filterProducts(){

    let text =
    document.getElementById("searchBar")
    .value.toLowerCase();

    let category =
    document.getElementById("categoryList")
    .value;

    let filtered =
    allProducts.filter(product=>{

        let searchMatch =
        product.title.toLowerCase()
        .includes(text);

        let categoryMatch =
        category==="all" ||
        product.category===category;

        return searchMatch &&
               categoryMatch;
    });

    displayProducts(filtered);
}

document.addEventListener(
"input",
filterProducts
);

document.addEventListener(
"change",
filterProducts
);

getProducts();