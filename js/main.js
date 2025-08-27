const prs = document.getElementById("prs");
const pr2 = document.getElementById("pr2");

async function getProducts() {
  let req = await fetch("https://fakestoreapi.com/products");
  let data = await req.json();
  makeProduct(data);
}

getProducts();

function makeProduct(mahsulotlar) {
  mahsulotlar.forEach((mahsulot) => {
    let div = document.createElement("div");
    div.classList.add(
      "swiper-slide",
      "my-8",
      "overflow-hidden",
      "rounded-lg",
      "shadow-lg",
      "hover-scale",
      "bg-white"
    );
    div.innerHTML = `
            <div class="relative">
              <img 
                src="${mahsulot.image}" 
                alt="Men's casual premium slim fit t-shirt with contrast raglan long sleeves" 
                class="w-full h-64 object-contain"
              >
              <div class="absolute top-2 right-2 bg-red-500 text-white text-sm font-bold px-2 py-1 rounded-md">
                15% OFF
              </div>
            </div>
            
            <div class="p-4">
              <div class="flex justify-between items-start mb-2">
                <h3 class="text-lg font-semibold text-gray-800 line-clamp-1">
                 ${mahsulot.title}
                </h3>
                <p class="text-lg font-bold text-blue-600">$${mahsulot.price}</p>
              </div>
              
              <p class="text-gray-600 text-sm mb-4 line-clamp-2">
                  ${mahsulot.description}
              </p>
              
              <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-xs font-semibold text-gray-700 mb-4">
               ${mahsulot.category}
              </span>
              
              <div class="flex items-center mb-4">
                <div class="flex">
                  <span class="text-yellow-400">★</span>
                  <span class="text-yellow-400">★</span>
                  <span class="text-yellow-400">★</span>
                  <span class="text-yellow-400">★</span>
                  <span class="text-gray-300">★</span>
                </div>
                <span class="text-gray-600 text-sm ml-2">(${mahsulot.rating.count} reviews)</span>
              </div>
              
              <div class="flex space-x-2">
                <button class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-200">
                  Add to Cart
                </button>
                <button class="p-2 text-gray-600 hover:text-blue-600 transition duration-200">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
            </div>
        `;

    prs.appendChild(div);
  });
}

async function getProducts2() {
  let req = await fetch("https://dummyjson.com/products");
  let data = await req.json();
  makeProduc2(data.products);
}

getProducts2();

function makeProduc2(prs) {
  prs.forEach((pr) => {
    let div = document.createElement("div");
    div.classList.add("bg-white", "rounded-lg", "shadow-md", "overflow-hidden");
    div.innerHTML = `
          <img src="${pr.thumbnail}" alt="Product 1"
          class="w-full h-48 object-contain">
        <div class="p-4">
          <h2 class="text-lg font-semibold line-clamp-1">${pr.title}</h2>
          <p class="text-gray-600 line-clamp-3">${pr.description}</p>
          <p class="text-xl font-bold mt-2">$${pr.price}</p>
        </div>
    `;

    pr2.appendChild(div)
  });
}
