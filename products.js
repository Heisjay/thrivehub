/**
 * THRIVE HUB — product catalog
 * ------------------------------------------------------------
 * This file is the store's ENTIRE database. There is no backend on
 * GitHub Pages, so this array is what customers see when they load
 * the site.
 *
 * To change stock, prices, sizes, or add/remove a product:
 *   1. Open admin.html on your own computer (just double-click it).
 *   2. Make your edits there.
 *   3. Click "Export products.js" and replace this file with the
 *      new one it gives you.
 *   4. Commit + push to GitHub. The live site updates within a
 *      minute or two.
 *
 * Image paths: either a filename of an image sitting next to
 * index.html in this same repo (e.g. "thrive-black.jpg"), or a
 * data:image/... URL (what admin.html produces when you upload a
 * photo — it embeds the image directly into this file so no image
 * hosting is needed).
 */
window.THRIVE_PRODUCTS = [
  {
    id: "black-tee",
    name: "THRIVE Black Tee",
    color: "Black",
    price: 80,
    img: "thrive-black.jpg",
    stock: 10,
    sizes: ["Small", "Medium", "Large", "XL", "2XL"]
  },
  {
    id: "white-tee",
    name: "THRIVE White Tee",
    color: "White",
    price: 80,
    img: "thrive-white.jpg",
    stock: 10,
    sizes: ["Small", "Medium", "Large", "XL", "2XL"]
  }
];
