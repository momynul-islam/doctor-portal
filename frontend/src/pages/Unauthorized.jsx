import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white border border-gray-200 rounded-xl shadow-sm p-8 text-center">
        <div className="text-5xl mb-4">🚫</div>

        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Unauthorized Access
        </h1>

        <p className="text-gray-600 mb-6">
          You don’t have permission to view this page. Please contact an
          administrator if you believe this is a mistake.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          Go back to Home
        </Link>
      </div>
    </div>
  );
}
