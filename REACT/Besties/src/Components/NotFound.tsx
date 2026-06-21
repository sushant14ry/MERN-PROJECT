import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        
        <h1 className="text-9xl font-extrabold text-gray-800">404</h1>
        
        <p className="text-2xl md:text-3xl font-semibold text-gray-700 mt-4">
          Page Not Found
        </p>
        
        <p className="text-gray-500 mt-2">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition"
        >
          Go Back Home
        </Link>

      </div>
    </div>
  );
};

export default NotFound;