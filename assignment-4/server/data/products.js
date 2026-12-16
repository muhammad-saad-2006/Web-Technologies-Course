// Initial product data copied from Assignment 3's products.json.
// This file is used only by seed.js to put the starter products into MongoDB.
// The live API reads product records from the database, not from this file.

const womenSizes = [
  "5", "5.5", "6", "6.5", "7", "7.5", "8",
  "8.5", "9", "9.5", "10", "10.5", "11"
];

const menSizes = [
  "8", "8.5", "9", "9.5", "10", "10.5", "11",
  "11.5", "12", "12.5", "13", "13.5", "14"
];

const products = [
  {
    slug: "womens-cruiser-slip-on",
    name: "Women's Cruiser Slip On",
    category: "Women's Shoes",
    color: "Blizzard",
    price: 100,
    image: "images/Best Sellers/women_cruiser_slip_on.png",
    isNewArrival: true,
    requiresSize: true,
    sizeLabel: "Women's US size",
    sizes: womenSizes,
    sizeNote: "The Cruiser Slip On fits true to size for most customers.",
    description:
      "Slip in and go. The Cruiser Slip On keeps the classic Cruiser look without the laces. Its breathable tree-knit upper makes it light and comfortable for everyday wear.",
    features: [
      "Breathable tree-knit upper made with a TENCEL™ Lyocell and recycled-polyester blend.",
      "Soft Merino-wool blend lining.",
      "Sugarcane-based SweetFoam® cushioning.",
      "Featherbed™ memory-foam insole for added comfort."
    ],
    officialUrl:
      "https://www.allbirds.com/products/womens-cruiser-slip-on-blizzard"
  },
  {
    slug: "womens-canvas-cruiser-slip-on",
    name: "Women's Canvas Cruiser Slip On",
    category: "Women's Shoes",
    color: "Warm White",
    price: 75,
    image: "images/Best Sellers/women_canvas_cruiser_slip_on.png",
    isNewArrival: true,
    requiresSize: true,
    sizeLabel: "Women's US size",
    sizes: womenSizes,
    sizeNote: "The Cruiser Slip On Canvas fits true to size for most customers.",
    officialUrl:
      "https://www.allbirds.com/products/womens-cruiser-slip-on-canvas"
  },
  {
    slug: "womens-runner-nz-slip-on",
    name: "Women's Runner NZ Slip On",
    category: "Women's Shoes",
    color: "Mushroom",
    price: 105,
    image: "images/Best Sellers/women_runner_nz_slip_on.png",
    isNewArrival: true,
    requiresSize: true,
    sizeLabel: "Women's US size",
    sizes: womenSizes,
    sizeNote: "The Runner NZ Slip On fits true to size for most customers.",
    officialUrl:
      "https://www.allbirds.com/products/womens-runner-nz-slip-on"
  },
  {
    slug: "womens-canvas-cruiser",
    name: "Women's Canvas Cruiser",
    category: "Women's Shoes",
    color: "Sea Spray",
    price: 75,
    image: "images/Best Sellers/women_canvas_cruiser.png",
    isNewArrival: true,
    requiresSize: true,
    sizeLabel: "Women's US size",
    sizes: womenSizes,
    sizeNote: "The Cruiser Canvas fits true to size for most customers.",
    officialUrl:
      "https://www.allbirds.com/products/womens-cruiser-canvas"
  },
  {
    slug: "womens-tree-runner-nz",
    name: "Women's Tree Runner NZ",
    category: "Women's Shoes",
    color: "Medium Grey",
    price: 100,
    image: "images/Best Sellers/womens_tree_runner_nz.png",
    isNewArrival: true,
    requiresSize: true,
    sizeLabel: "Women's US size",
    sizes: womenSizes,
    sizeNote: "The Tree Runner NZ fits true to size for most customers.",
    officialUrl:
      "https://www.allbirds.com/products/womens-tree-runner-nz"
  },
  {
    slug: "mens-runner-nz-slip-on-mushroom",
    name: "Men's Runner NZ Slip On",
    category: "Men's Shoes",
    color: "Mushroom",
    price: 105,
    image: "images/Best Sellers/mens_runner_nz.png",
    isNewArrival: true,
    requiresSize: true,
    sizeLabel: "Men's US size",
    sizes: menSizes,
    sizeNote: "The Runner NZ Slip On fits true to size for most customers.",
    officialUrl:
      "https://www.allbirds.com/products/mens-runner-nz-slip-on"
  },
  {
    slug: "mens-runner-nz-slip-on-dark-navy",
    name: "Mens Runner NZ Slip On",
    category: "Men's Shoes",
    color: "Dark Navy",
    price: 105,
    image: "images/Best Sellers/mens_runner_nz_1.png",
    isNewArrival: true,
    requiresSize: true,
    sizeLabel: "Men's US size",
    sizes: menSizes,
    sizeNote: "The Runner NZ Slip On fits true to size for most customers.",
    officialUrl:
      "https://www.allbirds.com/products/mens-runner-nz-slip-on"
  },
  {
    slug: "mens-cruiser",
    name: "Mens Cruiser",
    category: "Men's Shoes",
    color: "Medium Grey",
    price: 105,
    image: "images/Best Sellers/mens_cruiser.png",
    isNewArrival: true,
    requiresSize: true,
    sizeLabel: "Men's US size",
    sizes: [...menSizes, "15"],
    sizeNote: "The Cruiser fits true to size for most customers.",
    officialUrl:
      "https://www.allbirds.com/products/mens-cruiser-natural-black-blizzard"
  }
];

module.exports = products;
