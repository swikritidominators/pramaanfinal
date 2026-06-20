document.getElementById("buyerBtn").addEventListener("click", () => {
    alert("Buyer Login clicked!");
});

document.getElementById("sellerBtn").addEventListener("click", () => {
    alert("Seller Login clicked!");
});
document.getElementById("buyerBtn").onclick = () => window.open("https://subtle-sundae-81d87d.netlify.app/", "_blank");
document.getElementById("sellerBtn").onclick = () => window.open("https://pramaan-blue.vercel.app/", "_blank");