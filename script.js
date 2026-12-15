
/* ==========================================
   PLANELOT - WEBSITE FUNCTIONALITY
========================================== */

const WHATSAPP_NUMBER = "27639846588";

const categories = [
  "Jeans",
  "Dresses",
  "Tracksuits",
  "T-Shirts",
  "Suits and Formal Sets"
];

// Sample fashion image collections.
// Replace these image URLs with your own product pictures later.

const imageCollections = {
  "Jeans": [
    "photo-1541099649105-f69ad21f3246",
    "photo-1542272604-787c3835535d",
    "photo-1548883354-7622d03aca27",
    "photo-1475178626620-a4d074967452",
    "photo-1543076447-215ad9ba6923",
    "photo-1582418702059-97ebafb35d09",
    "photo-1541099649105-f69ad21f3246",
    "photo-1542272604-787c3835535d",
    "photo-1548883354-7622d03aca27",
    "photo-1475178626620-a4d074967452"
  ],

  "Dresses": [
  "images/dresses/1.jpg",
  "images/dresses/2.jpg",
  "images/dresses/3.jpg",
  "images/dresses/4.jpg",
  "images/dresses/5.jpg",
  "images/dresses/6.jpg",
  "images/dresses/7.jpg",
  "images/dresses/8.jpeg",
  "images/dresses/9.jpeg",
  "images/dresses/10.jpeg"
],


  "Tracksuits": [
   "images/tracksuits/1.jpg",
   "images/tracksuits/2.jpg",
   "images/tracksuits/3.jpg",
   "images/tracksuits/4.jpg",
   "images/tracksuits/5.jpg",
   "images/tracksuits/6.jpg",
   "images/tracksuits/7.jpg",
   "images/tracksuits/8.jpg",
   "images/tracksuits/9.jpeg",
   "images/tracksuits/10.jpg"
  ],

  "T-Shirts": [
  "images/tshirts/1.jpeg",
  "images/tshirts/2.jpeg",
  "images/tshirts/3.jpeg",
  "images/tshirts/4.jpeg",
  "images/tshirts/5.jpeg",
  "images/tshirts/6.jpeg",
  "images/tshirts/7.jpg",
  "images/tshirts/8.jpg",
  "images/tshirts/9.jpeg",
  "images/tshirts/1O.jpg"
  ],


  "Suits and Formal Sets": [
    "images/formal-sets/1.jpeg",
    "images/formal-sets/2.jpeg",
    "images/formal-sets/3.jpeg",
    "images/formal-sets/4.jpeg",
    "images/formal-sets/5.jpg",
    "images/formal-sets/6.jpg",
    "images/formal-sets/7.jpg",
    "images/formal-sets/8.jpg",
    "images/formal-sets/9.jpg",
    "images/formal-sets/10.jpeg"
  ]
};

function imageUrl(photoId, width = 700) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`;
  function getImageSrc(image) {
  return image.startsWith("images/")
    ? image
    : imageUrl(image, 900);
}
}

// Create sample products.
const products = [];

const productNames = {
  "Jeans": [
    "Classic Handmade Jeans",
    "Wide Leg Denim",
    "Straight Cut Jeans",
    "High Waist Denim",
    "Baggy Denim Jeans",
    "Custom Fit Jeans",
    "Vintage Style Jeans",
    "Relaxed Fit Denim",
    "Premium Denim Pants",
    "Everyday Denim"
  ],

  "Dresses": [
    "Elegant Handmade Dress",
    "Classic Summer Dress",
    "Floral Design Dress",
    "Bodycon Dress",
    "Evening Style Dress",
    "Custom Fit Dress",
    "Casual Chic Dress",
    "Statement Dress",
    "Luxury Handmade Dress",
    "Signature PlaneLot Dress"
  ],

  "Tracksuits": [
    "Classic Handmade tracksuits",
    "Everyday Bucket tracksuits",
    "Statement Fashion tracksuits",
    "Custom Design tracksuits",
    "Casual Streetwear tracksuits",
    "Premium Fabric tracksuits",
    "Signature PlaneLot tracksuits",
    "Classic Style tracksuits",
    "Modern Bucket tracksuits",
    "Custom Made tracksuits"
  ],

  "T-Shirts": [
    "Classic Handmade T-Shirt",
    "Oversized T-Shirt",
    "Relaxed Fit Tee",
    "Custom Design T-Shirt",
    "Signature PlaneLot Tee",
    "Statement T-Shirt",
    "Premium Cotton Tee",
    "Streetwear T-Shirt",
    "Everyday Basic Tee",
    "Custom Fit T-Shirt"
    
  ],


  "Suits and Formal Sets": [
    "Classic Two-Piece Set",
    "Elegant Matching Set",
    "Streetwear Two-Piece",
    "Custom Design Set",
    "Premium Handmade Set",
    "Casual Matching Outfit",
    "Signature PlaneLot Set",
    "Modern Two-Piece Outfit",
    "Luxury Matching Set",
    "Custom Fit Two-Piece"
  ]
};

categories.forEach(category => {

  for (let i = 0; i < 10; i++) {

    const photoIndex = i % imageCollections[category].length;
const photo = imageCollections[category][photoIndex];

    products.push({
      id: `${category}-${i + 1}`,
      name: productNames[category][i],
      category: category,

      description:
        `A handmade ${category.toLowerCase()} piece, carefully sewn by PlaneLot. Made with attention to fabric, fit and detail. Custom sizing is available.`,

      sizes: ["S", "M", "L", "XL", "XXL", "Custom Made"],

      images: [
  photo,
  imageCollections[category][(photoIndex + 1) % imageCollections[category].length],
  imageCollections[category][(photoIndex + 2) % imageCollections[category].length]
]
    });

  }

});


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

const productGrid = document.getElementById("product-grid");

function displayProducts(productList) {

  productGrid.innerHTML = "";

  if (productList.length === 0) {
    productGrid.innerHTML = `
      <div class="no-products">
        <h3>No products found</h3>
        <p>Try another search or category.</p>
      </div>
    `;
    return;
  }

  productList.forEach(product => {

    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
      <img
        src="${product.images[0]}"
        alt="${product.name}"
        loading="lazy"
      >

      <div class="product-card-info">
        <h3>${product.name}</h3>

        <p>${product.category} · Handmade to order</p>

        <button type="button">
          ASK PRICE ON WHATSAPP
        </button>
      </div>
    `;

    card.addEventListener("click", () => {
      openProduct(product.id);
    });

    productGrid.appendChild(card);

  });

}


// ==========================================
// SEARCH AND FILTERS
// ==========================================

const searchInput = document.getElementById("product-search");
const categoryFilter = document.getElementById("category-filter");
const sizeFilter = document.getElementById("size-filter");

function filterProducts() {

  const searchText = searchInput.value.toLowerCase().trim();

  const selectedCategory = categoryFilter.value;
  const selectedSize = sizeFilter.value;

  const filteredProducts = products.filter(product => {

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const matchesSize =
      selectedSize === "all" ||
      product.sizes.includes(selectedSize);

    return matchesSearch && matchesCategory && matchesSize;

  });

  displayProducts(filteredProducts);

}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
sizeFilter.addEventListener("change", filterProducts);


// ==========================================
// CATEGORY SHORTCUTS
// ==========================================

document.querySelectorAll(".category-card").forEach(card => {

  card.addEventListener("click", () => {

    const category = card.dataset.category;

    categoryFilter.value = category;

    filterProducts();

  });

});


// ==========================================
// PRODUCT DETAILS AND IMAGE GALLERY
// ==========================================

const productModal = document.getElementById("product-modal");
const modalImage = document.getElementById("modal-image");
const modalProductName = document.getElementById("modal-product-name");
const modalProductDescription = document.getElementById("modal-product-description");
const modalThumbnails = document.getElementById("modal-thumbnails");
const modalSize = document.getElementById("product-size");
const modalWhatsApp = document.getElementById("modal-whatsapp");

let currentProduct = null;
let currentImageIndex = 0;

function openProduct(productId) {

  currentProduct = products.find(product => product.id === productId);

  if (!currentProduct) return;

  currentImageIndex = 0;

  modalProductName.textContent = currentProduct.name;

  modalProductDescription.textContent = currentProduct.description;

  modalSize.value = "S";

  updateGallery();

  updateWhatsAppLink();

  productModal.classList.add("active");
  productModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

}

function updateGallery() {

  if (!currentProduct) return;

  modalImage.src = currentProduct.images[currentImageIndex];

  modalImage.alt = currentProduct.name;

  modalThumbnails.innerHTML = "";

  currentProduct.images.forEach((image, index) => {

    const thumbnail = document.createElement("img");

    thumbnail.src = image;
    thumbnail.alt = `${currentProduct.name} image ${index + 1}`;

    if (index === currentImageIndex) {
      thumbnail.classList.add("active");
    }

    thumbnail.addEventListener("click", () => {

      currentImageIndex = index;

      updateGallery();

    });

    modalThumbnails.appendChild(thumbnail);

  });

}

function nextImage() {

  if (!currentProduct) return;

  currentImageIndex =
    (currentImageIndex + 1) % currentProduct.images.length;

  updateGallery();

}

function previousImage() {

  if (!currentProduct) return;

  currentImageIndex =
    (currentImageIndex - 1 + currentProduct.images.length) %
    currentProduct.images.length;

  updateGallery();

}

document.getElementById("next-image").addEventListener("click", nextImage);

document.getElementById("previous-image").addEventListener("click", previousImage);


// ==========================================
// WHATSAPP ORDERING
// ==========================================

function updateWhatsAppLink() {

  if (!currentProduct) return;

  const selectedSize = modalSize.value;

  const message =
    `Hi PlaneLot, I saw ${currentProduct.name} on your website. How much is it in size ${selectedSize}?`;

  modalWhatsApp.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

}

modalSize.addEventListener("change", updateWhatsAppLink);


// ==========================================
// CLOSE PRODUCT MODAL
// ==========================================

function closeProduct() {

  productModal.classList.remove("active");

  productModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}

document.getElementById("modal-close").addEventListener("click", closeProduct);

productModal.addEventListener("click", event => {

  if (event.target === productModal) {
    closeProduct();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeProduct();
  }

  if (productModal.classList.contains("active")) {

    if (event.key === "ArrowRight") {
      nextImage();
    }

    if (event.key === "ArrowLeft") {
      previousImage();
    }

  }

});


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

  navigation.classList.toggle("active");

});

navigation.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {
    navigation.classList.remove("active");
  });

});


// ==========================================
// FOOTER YEAR
// ==========================================

document.getElementById("current-year").textContent =
  new Date().getFullYear();


// ==========================================
// START WEBSITE
// ==========================================

displayProducts(products);
