"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Bonus Features States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);

  // Fetching Data from FakeStoreAPI
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Handle Search and Category Filter
  useEffect(() => {
    let result = products;

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchTerm.trim() !== "") {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(result);
    setVisibleCount(6); 
  }, [searchTerm, selectedCategory, products]);

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

  // 1. Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-lg font-medium text-gray-700">Loading Products...</span>
      </div>
    );
  }

  // 2. Error State
  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 p-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg max-w-md text-center shadow-md">
          <p className="font-bold text-lg mb-2">Error Occurred</p>
          <p>{error}. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8 text-black">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-8 tracking-tight">
          Product Listing Page
        </h1>

        {/* Bonus: Search & Filter Section */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 justify-between items-center bg-white p-4 rounded-xl shadow-sm">
          <input
            type="text"
            placeholder="Search products by title..."
            className="w-full md:max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-black"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-gray-600 font-medium whitespace-nowrap">Filter:</span>
            <select
              className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 capitalize transition text-black"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Responsive Grid Layout */}
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 text-lg mt-10">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.slice(0, visibleCount).map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-gray-100"
              >
                {/* Product Image */}
                <div className="p-6 bg-white flex justify-center items-center h-64 border-b border-gray-50">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full object-contain hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Product Info */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full mb-3">
                      {product.category}
                    </span>
                    <h2 className="text-lg font-bold text-gray-900 mb-2 truncate" title={product.title}>
                      {product.title}
                    </h2>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {product.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-black text-gray-900">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    {/* View Details Button */}
                    <button
                      onClick={() => alert(`Product Details:\n\n${product.title}\n\nPrice: $${product.price}\n\nCategory: ${product.category}`)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-xl transition duration-200 shadow-sm"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bonus: Load More Button */}
        {visibleCount < filteredProducts.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-8 rounded-xl shadow transition duration-200"
            >
              Load More Products
            </button>
          </div>
        )}
      </div>
    </main>
  );
}