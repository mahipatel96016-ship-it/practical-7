import React from "react";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      category: "Electronics",
      icon: "💻",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 25000,
      category: "Electronics",
      icon: "📱",
    },
    {
      id: 3,
      name: "Headphones",
      price: 2500,
      category: "Accessories",
      icon: "🎧",
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
      category: "Accessories",
      icon: "⌨️",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-gray-800 sm:text-5xl">
            Product List
          </h1>

          <p className="mt-3 text-gray-600">
            Explore our latest products
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Product Icon */}
              <div className="flex h-40 items-center justify-center bg-blue-50 transition-colors duration-300 group-hover:bg-blue-100">
                <span className="text-6xl transition-transform duration-300 group-hover:scale-110">
                  {product.icon}
                </span>
              </div>

              {/* Product Details */}
              <div className="p-6">
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  {product.category}
                </span>

                <h2 className="mt-4 text-2xl font-bold text-gray-800">
                  {product.name}
                </h2>

                <p className="mt-3 text-2xl font-extrabold text-blue-600">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <button
                  className="mt-5 w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:bg-blue-700 hover:shadow-lg active:scale-95"
                >
                  View Product
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ProductList;
