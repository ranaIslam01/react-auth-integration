import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-gray-100">

      {/* HERO SECTION */}
      <section className="bg-linear-to-r from-blue-500 to-blue-700 text-white py-20">
        <div className="container mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to Book Heaven 📚
          </h1>
          <p className="text-lg md:text-xl mb-6 font-light">
            Find your favourite books, best sellers & exclusive deals in one place!
          </p>
          <Link
            to="/books"
            className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-200 duration-200"
          >
            Explore Books
          </Link>
        </div>
      </section>

      {/* FEATURED BOOKS */}
      <section className="py-14">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Featured Books</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((book) => (
              <div key={book} className="bg-white shadow rounded-lg p-4">
                <img
                  className="rounded-md mb-3"
                  src="https://picsum.photos/300/200"
                  alt="Book"
                />
                <h3 className="font-semibold text-lg">Book Title {book}</h3>
                <p className="text-gray-600 text-sm mb-2">Author Name</p>
                <button className="bg-blue-500 text-white w-full py-2 rounded-md hover:bg-blue-600">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-14 bg-gray-200">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Categories</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {["Novel", "Islamic", "Science", "Programming"].map((cat) => (
              <div
                key={cat}
                className="bg-white p-6 text-center text-lg font-semibold rounded-lg shadow hover:bg-blue-100 cursor-pointer"
              >
                {cat}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-8 mt-10">
        <div className="text-center">
          <p className="text-lg">© 2025 Book Heaven. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
