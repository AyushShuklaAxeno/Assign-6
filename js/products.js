// Plain data — no framework, easy to read top to bottom.
const products = [
  { id: 1, name: "T-shirt with Tape Details", price: 120, oldPrice: null, discount: null, rating: 4.5, image: "./assets/images/product-1.png", description: "A classic tee with a modern tape detail.", category: "new-arrivals" },
  { id: 2, name: "Skinny Fit Jeans", price: 240, oldPrice: 260, discount: 20, rating: 3.5, image: "./assets/images/product-2.png", description: "Slim through the hip and thigh, tapered leg.", category: "new-arrivals" },
  { id: 3, name: "Checkered Shirt", price: 180, oldPrice: null, discount: null, rating: 4.5, image: "./assets/images/product-3.png", description: "A relaxed-fit checkered cotton shirt.", category: "new-arrivals" },
  { id: 4, name: "Sleeve Striped T-shirt", price: 130, oldPrice: 160, discount: 30, rating: 4.5, image: "./assets/images/product-4.png", description: "Striped tee with contrast raglan sleeves.", category: "new-arrivals" },
  { id: 5, name: "Vertical Striped Shirt", price: 212, oldPrice: 232, discount: 20, rating: 5.0, image: "./assets/images/product-5.png", description: "Vertical stripe shirt in breathable cotton.", category: "top-selling" },
  { id: 6, name: "Courage Graphic T-shirt", price: 145, oldPrice: null, discount: null, rating: 4.0, image: "./assets/images/product-6.png", description: "Graphic print tee, regular fit.", category: "top-selling" },
  { id: 7, name: "Loose Fit Bermuda Shorts", price: 80, oldPrice: null, discount: null, rating: 3.0, image: "./assets/images/product-7.png", description: "Loose fit shorts, above-the-knee length.", category: "top-selling" },
  { id: 8, name: "Faded Skinny Jeans", price: 210, oldPrice: null, discount: null, rating: 4.5, image: "./assets/images/product-8.png", description: "Faded wash, skinny fit denim.", category: "top-selling" }
];

function getProductById(id) {
  return products.find(function (product) {
    return product.id === Number(id);
  }) || null;
}