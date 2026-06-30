// პროდუქტების მასივი
const products = [
    { id: 1, title: "Apple MacBook Air 13\" M1 chip 256GB Space Grey MGN63RU/A ", price: "1800 ₾", condition: "იდეალური", image: "data:image/webp;base64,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" },
    { id: 2, title: "Samsung Galaxy S22", price: "1450 ₾", condition: "განახლებული", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDB1zuNWjtdVyfxlyu89qcJSY1FpOHyPPY3Iiju8vI_A&s=10" },
    { id: 3, title: "Sony WH-1000XM4 ყურსასმენი", price: "450 ₾", condition: "მეორადი", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3TK78BIDhxQ2IYZEJChCiGeaphYeAHlKERPu8cb-GJg&s" },
    { id: 4, title: "Apple iPhone 13 Pro", price: "2500 ₾", condition: "ახალი", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOlS4zYtoY3sIIWEAi7K96B6vR9iN-Myhr3oZsYC4MZQ&s=10" },
    { id: 5, title: "Dell XPS 13 Plus", price: "2000 ₾", condition: "განახლებული", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx28dCxa2VRD5BOl0b9ZPOay_gB38aVB-tpPTSrFYTsA&s" },
    { id: 6, title: " Google Pixel 6 5G", price: "1300 ₾", condition: "მეორადი", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeAQBaSOBQLuSOREhvF67W7cVgJu62I3qToJpvcsbuGg&s=10" }
];

// პროდუქტების გამოსახვის ფუნქცია
function renderProducts() {
    const grid = document.getElementById("product-grid");
    if (!grid) return; // თუ გრიდი არ არსებობს, შეწყვიტე
    
    grid.innerHTML = ""; 
    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <span class="condition">${product.condition}</span>
            <h3>${product.title}</h3>
            <p class="price">${product.price}</p>
            <button class="btn-primary full-width" onclick="window.location.href='product.html?id=${product.id}'">ყიდვა</button>
        `;
        grid.appendChild(card);
    });
}

// ატვირთვის ფორმის ლოგიკა
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();

    const tradeInBtn = document.getElementById("trade-in-btn");
    const tradeInModal = document.getElementById("trade-in-modal");
    const closeBtn = document.querySelector(".close-trade-in-btn");
    const tradeInForm = document.getElementById("trade-in-form");

    if (tradeInBtn && tradeInModal) {
        tradeInBtn.onclick = (e) => {
            e.preventDefault();
            tradeInModal.style.display = "flex";
        };
    }

    if (closeBtn && tradeInModal) {
        closeBtn.onclick = () => {
            tradeInModal.style.display = "none";
        };
    }

    if (tradeInForm) {
        tradeInForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const newProduct = {
                id: products.length + 1,
                title: document.getElementById("trade-title").value,
                price: document.getElementById("trade-price").value + " ₾",
                condition: document.getElementById("trade-condition").value,
                image: document.getElementById("trade-image").value
            };

            products.push(newProduct);
            renderProducts();
            tradeInForm.reset();
            tradeInModal.style.display = "none";
            alert("პროდუქტი წარმატებით დაემატა!");
        });
    }
});