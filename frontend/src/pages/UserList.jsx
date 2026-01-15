import { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { getUsers, deleteUser } from "../services/apiUsers";
import { useAuth } from "../hooks/useAuth";
import Spinner from "../components/Spinner";

export default function UserList() {
  const { isAdmin } = useAuth();

  const [allUsers, setAllUsers] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");

  // Fetch all users once
  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      try {
        const res = await getUsers();
        setAllUsers(res.data);
        setUsers(res.data);
      } catch {
        toast.error("Failed to load users");
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  // Apply search & role filter on frontend
  useEffect(() => {
    let filtered = [...allUsers];

    if (role) {
      filtered = filtered.filter((user) => user.role === role);
    }

    if (search) {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(search.toLowerCase()) ||
          user.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    setUsers(filtered);
  }, [search, role, allUsers]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await deleteUser(id);
      toast.success("User deleted successfully");
      setAllUsers((prev) => prev.filter((user) => user._id !== id));
      setUsers((prev) => prev.filter((user) => user._id !== id));
    } catch {
      toast.error("Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
        <p className="text-gray-600 mt-1">Search and manage users</p>
      </div>

      {/* Actions & Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
        {/* Add User */}
        {isAdmin && (
          <Link
            to="/admin/users/new"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
          >
            + Add User
          </Link>
        )}

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search */}
          <input
            type="search"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full sm:w-64 rounded-md border border-gray-300 bg-white
              px-3 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
          />

          {/* Role Filter */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="
              w-full sm:w-56 rounded-md border border-gray-300
              bg-white px-3 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>
      </div>

      {/* Users Grid */}
      {users.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          No users found
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user._id}
              className="border rounded-lg p-4 flex flex-col justify-between shadow-sm"
            >
              <div>
                <p className="font-medium text-gray-800">{user.name}</p>
                <p className="text-gray-600 text-sm">{user.email}</p>
                <p className="text-gray-500 text-xs mt-1">Role: {user.role}</p>
              </div>

              {isAdmin && (
                <div className="flex gap-2 mt-4">
                  <Link
                    to={`/admin/users/${user._id}/edit`}
                    className="flex-1 text-center px-3 py-2 bg-orange-400 text-white rounded-md hover:bg-yellow-600 transition"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(user._id)}
                    className="flex-1 text-center px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
