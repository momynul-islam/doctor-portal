import { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { getDoctors, deleteDoctor } from "../services/apiDoctors";
import { useAuth } from "../hooks/useAuth";
import DoctorCard from "../components/DoctorCard";
import Spinner from "../components/Spinner";
import { DEPARTMENTS } from "../utils/constants";

export default function DoctorList() {
  const { isAdmin } = useAuth();

  const [allDoctors, setAllDoctors] = useState([]); // all fetched doctors
  const [doctors, setDoctors] = useState([]); // filtered doctors
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  // Fetch all doctors once
  useEffect(() => {
    async function fetchDoctors() {
      setLoading(true);
      try {
        const res = await getDoctors({}); // fetch all doctors
        setAllDoctors(res.data);
        setDoctors(res.data);
      } catch {
        toast.error("Failed to load doctors");
      } finally {
        setLoading(false);
      }
    }
    fetchDoctors();
  }, []);

  // Apply search & department filter in frontend
  useEffect(() => {
    let filtered = [...allDoctors];

    if (department) {
      filtered = filtered.filter((doc) => doc.department === department);
    }

    if (search) {
      filtered = filtered.filter((doc) =>
        doc.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    setDoctors(filtered);
  }, [search, department, allDoctors]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;

    try {
      await deleteDoctor(id);
      toast.success("Doctor deleted successfully");
      setAllDoctors((prev) => prev.filter((doc) => doc._id !== id));
      setDoctors((prev) => prev.filter((doc) => doc._id !== id));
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
        <h1 className="text-2xl font-bold text-gray-800">
          Ispahani Islamia Eye Institute & Hospital
        </h1>
        <p className="text-gray-600 mt-1">
          Search and find your desired eye specialist
        </p>
      </div>

      {/* Actions & Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
        {/* Add Doctor */}
        {isAdmin && (
          <Link
            to="/admin/doctors/new"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
          >
            + Add Doctor
          </Link>
        )}

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search */}
          <input
            type="search"
            placeholder="Search by doctor name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full sm:w-64 rounded-md border border-gray-300 bg-white
              px-3 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
          />

          {/* Department */}
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="
              w-full sm:w-56 rounded-md border border-gray-300
              bg-white px-3 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
          >
            <option value="">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Doctor Grid */}
      {doctors.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          No doctors found
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor._id}
              doctor={doctor}
              handleDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
