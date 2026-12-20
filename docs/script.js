const navLinks = document.querySelectorAll(".sidebar nav a");
const pages = document.querySelectorAll(".page-section");

navLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const targetId = this.getAttribute("href").substring(1);

        // Hide all pages
        pages.forEach(page => {
            page.classList.remove("active");
        });

        // Remove previous sidebar highlight
        navLinks.forEach(navLink => {
            navLink.classList.remove("active");
        });

        // Highlight selected sidebar item
        this.classList.add("active");

        // Show selected page
        const targetPage = document.getElementById(targetId);

        if (targetPage) {
            targetPage.classList.add("active");
        }
    });
});
// Product Search
const productSearch = document.getElementById("productSearch");
const productsTable = document.getElementById("productsTable");

if (productSearch && productsTable) {
    productSearch.addEventListener("input", function () {
        const searchValue = this.value.toLowerCase().trim();
        const rows = productsTable.querySelectorAll("tbody tr");

        rows.forEach(row => {
            const rowText = row.textContent.toLowerCase();
            row.style.display = rowText.includes(searchValue) ? "" : "none";
        });
    });
}
// Open and close Add Product Form
const addProductBtn = document.getElementById("addProductBtn");
const productForm = document.getElementById("productForm");

addProductBtn.addEventListener("click", function () {
    productForm.style.display = "block";
});
// Save New Product
const saveProductBtn = document.getElementById("saveProductBtn");
// Load and Display Products
window.addEventListener("DOMContentLoaded", function () {

    const tableBody = document.querySelector("#productsTable tbody");

    // Get original products from HTML
    const originalRows = Array.from(tableBody.querySelectorAll("tr"));

    const originalProducts = originalRows.map(row => ({
        id: row.cells[0].textContent,
        name: row.cells[1].textContent,
        category: row.cells[2].textContent,
        price: row.cells[3].textContent.replace("Rs. ", "").replace(/,/g, ""),
        stock: row.cells[4].textContent
    }));

    // Combine original and saved products
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

    const allProducts = [...originalProducts];

    savedProducts.forEach(savedProduct => {
        const index = allProducts.findIndex(product => product.id === savedProduct.id);

        if (index !== -1) {
            allProducts[index] = savedProduct;
        } else {
            allProducts.push(savedProduct);
        }
    });

    localStorage.setItem("products", JSON.stringify(allProducts));

    // Display all products
    tableBody.innerHTML = "";

    allProducts.forEach(product => {
        const newRow = tableBody.insertRow();

        newRow.innerHTML = `
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>Rs. ${Number(product.price).toLocaleString("en-IN")}</td>
        <td>${product.stock}</td>
        <td>${Number(product.stock) <= 10 ? "Reorder" : "Available"}</td>
        <td>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </td>
    `;
    });

});

saveProductBtn.addEventListener("click", function () {
    const id = document.getElementById("newProductId").value.trim();
    const name = document.getElementById("newProductName").value.trim();
    const category = document.getElementById("newCategory").value.trim();
    const price = document.getElementById("newPrice").value;
    const stock = document.getElementById("newStock").value;

    if (!id || !name || !category || price === "" || stock === "") {
        alert("Please fill in all product details.");
        return;
    }

    if (Number(price) < 0 || Number(stock) < 0) {
        alert("Price and stock cannot be negative.");
        return;
    }
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

    savedProducts.push({ id, name, category, price, stock });

    localStorage.setItem("products", JSON.stringify(savedProducts));

    const tableBody = document.querySelector("#productsTable tbody");

    const newRow = tableBody.insertRow();

    newRow.innerHTML = `
        <td>${id}</td>
        <td>${name}</td>
        <td>${category}</td>
        <td>Rs. ${Number(price).toLocaleString("en-IN")}</td>
        <td>${stock}</td>
        <td>${Number(stock) <= 10 ? "Reorder" : "Available"}</td>
        <td>
    <button class="edit-btn">Edit</button>
    <button class="delete-btn">Delete</button>
</td>
    `;

    document.getElementById("productForm").style.display = "none";

    document.querySelectorAll("#productForm input").forEach(input => {
        input.value = "";
    });

    alert("Product added successfully!");
});
// Edit Product
document.addEventListener("click", function (event) {

    if (event.target.classList.contains("edit-btn")) {

        const row = event.target.closest("tr");

        const name = prompt("Enter new product name:", row.cells[1].textContent);
        if (name === null || name.trim() === "") return;

        const category = prompt("Enter new category:", row.cells[2].textContent);
        if (category === null || category.trim() === "") return;

        const price = prompt("Enter new price:", row.cells[3].textContent.replace("Rs. ", "").replace(/,/g, ""));
        if (price === null || price.trim() === "" || Number(price) < 0 || !Number.isFinite(Number(price))) return;

        const stock = prompt("Enter new stock:", row.cells[4].textContent);
        if (stock === null || stock.trim() === "" || Number(stock) < 0 || !Number.isInteger(Number(stock))) return;

        row.cells[1].textContent = name.trim();
        row.cells[2].textContent = category.trim();
        row.cells[3].textContent = "Rs. " + Number(price).toLocaleString("en-IN");
        row.cells[4].textContent = stock;
        row.cells[5].textContent = Number(stock) <= 10 ? "Reorder" : "Available";
        const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

        const productId = row.cells[0].textContent;

        const updatedProducts = savedProducts.map(product => {
            if (product.id === productId) {
                return {
                    ...product,
                    name: name.trim(),
                    category: category.trim(),
                    price: price,
                    stock: stock
                };
            }
            return product;
        });





        localStorage.setItem("products", JSON.stringify(updatedProducts));

        alert("Product updated!");
    }
});
// Delete Product
document.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete-btn")) {

        const row = event.target.closest("tr");
        const productId = row.cells[0].textContent;

        const confirmDelete = confirm("Are you sure you want to delete this product?");

        if (confirmDelete) {
            row.remove();

            let savedProducts = JSON.parse(localStorage.getItem("products")) || [];

            savedProducts = savedProducts.filter(product => product.id !== productId);

            localStorage.setItem("products", JSON.stringify(savedProducts));

            alert("Product deleted successfully!");
        }
    }
});