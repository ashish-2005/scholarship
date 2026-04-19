import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex-1 p-6 md:p-10">
        {children}   {/* 🔥 THIS LINE IS CRITICAL */}
      </div>
    </div>
  );
}