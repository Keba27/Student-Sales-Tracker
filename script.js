
let products = [];

// Get webpage elements
const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");

const totalProducts = document.getElementById("totalProducts");
const totalRevenue = document.getElementById("totalRevenue");
const itemsSold = document.getElementById("itemsSold");

// Load saved products when the page opens
function loadProducts() {
    try {
        const savedProducts = localStorage.getItem("studentSalesProducts");

        if (savedProducts) {
            const parsedProducts = JSON.parse(savedProducts);

            if (Array.isArray(parsedProducts)) {
                products = parsedProducts;
            }
        }
    } catch (error) {
        console.error("Could not load saved products:", error);
        products = [];
    }
}

// Save products in the browser
function saveProducts() {
    localStorage.setItem(
        "studentSalesProducts",
        JSON.stringify(products)
    );
}

// Add a product
productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const price = Number(document.getElementById("productPrice").value);
    const stock = Number(document.getElementById("productStock").value);

    if (
        name === "" ||
        !Number.isFinite(price) ||
        price <= 0 ||
        !Number.isInteger(stock) ||
        stock < 0
    ) {
        alert("Please enter valid product information.");
        return;
    }

    const product = {
        id: Date.now(),
        name: name,
        price: price,
        stock: stock,
        sold: 0
    };

    products.push(product);

    saveProducts();
    displayProducts();
    updateDashboard();

    productForm.reset();
});

// Display products

function displayProducts() {
    productList.innerHTML = "";

    products.forEach(function(product) {
        const row = document.createElement("tr");

        // Product name
        const nameCell = document.createElement("td");
        nameCell.textContent = product.name;

        // Product price
        const priceCell = document.createElement("td");
        priceCell.textContent = "$" + product.price.toFixed(2);

        // Remaining stock
const stockCell = document.createElement("td");

if (product.stock === 0) {
    stockCell.textContent = "Out of Stock";
    stockCell.classList.add("out-of-stock");
} else if (product.stock <= 5) {
    stockCell.textContent = product.stock + " (Low Stock)";
    stockCell.classList.add("low-stock");
} else {
    stockCell.textContent = product.stock;
}

        // Number of products sold
        const soldCell = document.createElement("td");
        soldCell.textContent = product.sold;

        // Action buttons
        const actionCell = document.createElement("td");

        const sellButton = document.createElement("button");
        sellButton.textContent = "Sell 1";
        sellButton.disabled = product.stock === 0;

        sellButton.addEventListener("click", function() {
            recordSale(product.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.backgroundColor = "#dc2626";
        deleteButton.style.marginLeft = "8px";

        deleteButton.addEventListener("click", function() {
            deleteProduct(product.id);
        });

        actionCell.appendChild(sellButton);
        actionCell.appendChild(deleteButton);

        // Add everything to the row
        row.appendChild(nameCell);
        row.appendChild(priceCell);
        row.appendChild(stockCell);
        row.appendChild(soldCell);
        row.appendChild(actionCell);

        productList.appendChild(row);
    });
}

// Delete a product
function deleteProduct(productId) {
    const confirmed = confirm("Are you sure you want to delete this product?");

    if (!confirmed) {
        return;
    }

    products = products.filter(function(product) {
        return product.id !== productId;
    });

    saveProducts();
    displayProducts();
    updateDashboard();
}

// Record a sale
function recordSale(productId) {
    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product || product.stock <= 0) {
        alert("This product is out of stock.");
        return;
    }

    product.stock--;
    product.sold++;

    saveProducts();
    displayProducts();
    updateDashboard();
}

// Update dashboard
function updateDashboard() {
    const productCount = products.length;

    const soldCount = products.reduce(function(total, product) {
        return total + product.sold;
    }, 0);

    const revenue = products.reduce(function(total, product) {
        return total + (product.price * product.sold);
    }, 0);

    totalProducts.textContent = productCount;
    itemsSold.textContent = soldCount;
    totalRevenue.textContent = "$" + revenue.toFixed(2);
}

// Start the application
loadProducts();
displayProducts();
updateDashboard();
