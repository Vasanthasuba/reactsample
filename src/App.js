import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";

// Mock Product Data
const products = [
  {
    id: 1,
    name: "Smartphone X",
    company: "TechCorp",
    category: "Electronics",
    price: 699,
    rating: 4.5,
    discount: 10,
    availability: "In Stock",
    image: "https://picsum.photos/200?random=1",
  },
  {
    id: 2,
    name: "Laptop Pro",
    company: "CompWorld",
    category: "Electronics",
    price: 1200,
    rating: 4.8,
    discount: 15,
    availability: "Out of Stock",
    image: "https://picsum.photos/200?random=2",
  },
  {
    id: 3,
    name: "Running Shoes",
    company: "Sportify",
    category: "Fashion",
    price: 99,
    rating: 4.2,
    discount: 20,
    availability: "In Stock",
    image: "https://picsum.photos/200?random=3",
  },
  {
    id: 4,
    name: "Smartwatch Z",
    company: "TechCorp",
    category: "Electronics",
    price: 250,
    rating: 4.0,
    discount: 5,
    availability: "In Stock",
    image: "https://picsum.photos/200?random=4",
  },
  {
    id: 5,
    name: "Leather Jacket",
    company: "StyleHub",
    category: "Fashion",
    price: 150,
    rating: 4.3,
    discount: 25,
    availability: "In Stock",
    image: "https://picsum.photos/200?random=5",
  },
];

// ✅ All Products Page
function AllProducts() {
  const [category, setCategory] = useState("");
  const [company, setCompany] = useState("");
  const [availability, setAvailability] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  // Filtering
  let filtered = products.filter((p) => {
    return (
      (category ? p.category === category : true) &&
      (company ? p.company === company : true) &&
      (availability ? p.availability === availability : true)
    );
  });

  // Sorting
  if (sort === "price") filtered.sort((a, b) => a.price - b.price);
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  if (sort === "discount") filtered.sort((a, b) => b.discount - a.discount);

  // Pagination
  const itemsPerPage = 2;
  const startIndex = (page - 1) * itemsPerPage;
  const paginated = filtered.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-center mb-4">All Products</h2>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 justify-center mb-6">
        <select onChange={(e) => setCategory(e.target.value)} className="p-2 border rounded">
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
        </select>
        <select onChange={(e) => setCompany(e.target.value)} className="p-2 border rounded">
          <option value="">All Companies</option>
          <option value="TechCorp">TechCorp</option>
          <option value="CompWorld">CompWorld</option>
          <option value="Sportify">Sportify</option>
          <option value="StyleHub">StyleHub</option>
        </select>
        <select onChange={(e) => setAvailability(e.target.value)} className="p-2 border rounded">
          <option value="">All</option>
          <option value="In Stock">In Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
        <select onChange={(e) => setSort(e.target.value)} className="p-2 border rounded">
          <option value="">Sort By</option>
          <option value="price">Price</option>
          <option value="rating">Rating</option>
          <option value="discount">Discount</option>
        </select>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {paginated.map((p) => (
          <div key={p.id} className="border p-4 rounded shadow">
            <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded" />
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p>{p.company}</p>
            <p>Category: {p.category}</p>
            <p>Price: ${p.price}</p>
            <p>Rating: ⭐ {p.rating}</p>
            <p>Discount: {p.discount}%</p>
            <p>Status: {p.availability}</p>
            <Link
              to={`/product/${p.id}`}
              className="block bg-blue-500 text-white text-center p-2 mt-2 rounded"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-3 py-1 rounded ${page === i + 1 ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

// ✅ Product Details Page
function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2 className="text-center mt-20">Product Not Found</h2>;

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 border rounded shadow">
      <img src={product.image} alt={product.name} className="w-full h-60 object-cover rounded" />
      <h2 className="text-2xl font-bold mt-4">{product.name}</h2>
      <p>Company: {product.company}</p>
      <p>Category: {product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Rating: ⭐ {product.rating}</p>
      <p>Discount: {product.discount}%</p>
      <p>Status: {product.availability}</p>
      <Link to="/" className="block bg-green-500 text-white text-center p-2 mt-4 rounded">
        Back to Products
      </Link>
    </div>
  );
}

// ✅ App Component with Router
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AllProducts />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default App;