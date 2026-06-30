// 1. პროდუქტების ბაზა
const productsData = [
    {
        id: 1,
        title: "Apple MacBook Air 13\" M1 chip 256GB Space Grey MGN63RU/A    ",
        price: "1800 ₾",
        condition: "იდეალური",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0-yTo6B22UWDl0yywBupEUqSUU7nhsvTOnWCVh7DELA&s=10",
        display: "13.3 ინჩი",
        camera: "720p FaceTime"
    },
    {
        id: 2,
        title: "Samsung Galaxy S22 ",
        price: "1450 ₾",
        condition: "განახლებული",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDB1zuNWjtdVyfxlyu89qcJSY1FpOHyPPY3Iiju8vI_A&s=10",
        os: "Android 14",
        display: "6.8 ინჩი AMOLED",
        camera: "108 MP"
    },
    {
        id: 3,
        title: "Sony WH-1000XM4 ყურსასმენი",
        price: "450 ₾",
        condition: "მეორადი",
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTNEXdp31v5I_V1mR-jzNP-gS9s_flZlkq7eJpm5FWu40osBQVYK0QaPkYMJ4m8Bz_aZOqfbZVVq17K2zPCF6QFF4bP1ZQaeZg0pMW-dLTccrbOkPlyAtIeymirrV5e1hakzFIXgcg&usqp=CAc",
        os: "არ აქვს",
        display: "არ აქვს",
        camera: "ხმაურის ჩახშობა (ANC)"
    },

];

// 2. ფუნქცია, რომელიც ეშვება გვერდის გახსნისთანავე
document.addEventListener("DOMContentLoaded", () => {
    
    // ვიღებთ ID-ს URL-დან (მაგალითად: product.html?id=2)
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    // თუ URL-ში მოიძებნა ID
    if (productId) {
        // ვეძებთ პროდუქტს ბაზაში ID-ის მიხედვით
        const selectedProduct = productsData.find(product => product.id == productId);

        if (selectedProduct) {
            // თუ ვიპოვეთ, მონაცემები ჩაგვაქვს HTML-ში
            document.getElementById('detail-title').innerText = selectedProduct.title;
            document.getElementById('detail-price').innerText = selectedProduct.price;
            document.getElementById('detail-image').src = selectedProduct.image;
            document.getElementById('detail-condition').innerText = `მდგომარეობა: ${selectedProduct.condition}`;
            
            // ტექნიკური მახასიათებლები
            document.getElementById('detail-os').innerText = selectedProduct.os;
            document.getElementById('detail-display').innerText = selectedProduct.display;
            document.getElementById('detail-camera').innerText = selectedProduct.camera;
        } else {
            // თუ პროდუქტი არ მოიძებნა
            document.getElementById('detail-title').innerText = "პროდუქტი ვერ მოიძებნა";
            document.getElementById('detail-price').innerText = "";
        }
    } else {
        // თუ პირდაპირ გახსნეს product.html (ID-ის გარეშე)
        document.getElementById('detail-title').innerText = "გთხოვთ აირჩიოთ პროდუქტი მთავარი გვერდიდან";
        document.getElementById('detail-price').innerText = "";
    }
});