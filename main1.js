
const products1 = [
    {
      name: "Handbag",
      price: "₹4,999",
      image: "handbag.jpg",
      discount:"50%",
    },
    {
      name: "Shirt",
      price: "₹2,499",
      image: "file:///Users/mathan/Documents/chitra/flipkart/shirt.jpg",
      discount:"20%"
    },
    {
      name: "Lipstick",
      price: "₹49,999",
      image: "file:///Users/mathan/Documents/chitra/flipkart/lipstick.png",
      discount:"40%"

    },
    {
      name: "Soap",
      price: "₹1,999",
      image: "file:///Users/mathan/Documents/chitra/flipkart/soap.png",
      discount:"10%"
    },
    {
      name: "Printer",
      price: "₹11,999",
      image: "printer.jpg",
      discount:"30%"
    },
    {
      name: "Saree",
      price: "₹2,499",
      image: "saree2.jpg",
      discount:"10%"
    },
    {
      name: "Watch",
      price: "₹49,999",
      image: "file:///Users/mathan/Documents/html/watch.jpg",
      discount:"40%"
    },
    {
      name: "Artificial Flower",
      price: "₹1,999",
      image: "file:///Users/mathan/Documents/chitra/flipkart/flower.jpg",
      discount:"10%"
    },
    {
      name: "Teddy",
      price: "₹1,999",
      image: "file:///Users/mathan/Documents/chitra/flipkart/teddy3.jpg",
      discount:"10%"
    },
    {
      name: "TV",
      price: "₹14,999",
      image: "file:///Users/mathan/Documents/chitra/flipkart/tv1.jpg",
      discount:"20%"
    },
    {
      name: "Mobile",
      price: "₹11,999",
      image: "file:///Users/mathan/Documents/chitra/flipkart/mobile4.jpg",
      discount:"10%"
    },
    {
      name: "mouse",
      price: "₹1,999",
      image: "file:///Users/mathan/Documents/html/wireless.jpg",
      discount:"10%"
    },
    {
      name: "Chair",
      price: "₹12,999",
      image: "file:///Users/mathan/Documents/chitra/flipkart/chair.jpg",
      discount:"40%"
    },
    {
      name: "Design Cupboard",
      price: "₹16,099",
      image: "file:///Users/mathan/Documents/chitra/flipkart/designcuboard.jpg",
      discount:"20%"
    },
    {
      name: "Cupboard",
      price: "₹15,000",
      image: "file:///Users/mathan/Documents/chitra/flipkart/cubboard.jpg",
      discount:"10%",
    }
  ];
  
  const container = document.getElementById("products");
  
  products1.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <p>${product.discount}</p>
    `;
    container.appendChild(card);
  });
  