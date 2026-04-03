import React from "react";

function LandingPage() {
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-500 to-purple-600 flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 text-white">
        <h1 className="text-2xl font-bold">MyBrand</h1>
        <nav className="space-x-6">
          <a href="#features" className="hover:text-yellow-300">Features</a>
          <a href="#pricing" className="hover:text-yellow-300">Pricing</a>
          <a href="#contact" className="hover:text-yellow-300">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center text-white px-6">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAunzhYY0ECWWNUgOBEU4Etn1CuYxHmVheMA&s"
          alt="Landing illustration"
          className="rounded-lg shadow-lg mb-6 animate-bounce"
        />
        <h2 className="text-5xl font-extrabold mb-4 animate-pulse">
          Welcome to My Website
        </h2>
        <p className="text-lg mb-6 max-w-xl">
          Build modern, responsive websites quickly with React and Tailwind CSS.
        </p>
        <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition transform hover:scale-105">
          Get Started
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center text-white py-4 bg-black bg-opacity-30">
        © 2026 MyBrand. All rights reserved.
      </footer>
    </div>
  );
}

export default LandingPage;
