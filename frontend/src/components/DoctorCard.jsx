import { Link } from "react-router-dom";
import { FaEye, FaRegEdit, FaTrash } from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";

function DoctorCard({ doctor, handleDelete }) {
  const { isAdmin } = useAuth();

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition overflow-hidden">
      {/* Image */}
      <div className="relative h-48 bg-gray-100">
        <img
          src={doctor.photo?.url || "/doctor-placeholder.png"}
          alt={doctor.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold text-gray-800">{doctor.name}</h3>

        <p className="mt-1 text-sm text-gray-600">{doctor.designation}</p>

        <p className="text-sm text-blue-600 font-medium">{doctor.department}</p>

        {/* Actions */}
        <div className="mt-4 flex justify-center gap-3">
          <Link
            to={`/doctors/${doctor._id}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gray-300 text-gray-600 hover:border-blue-600 hover:text-blue-600 transition"
            title="View details"
          >
            <FaEye size={14} />
          </Link>

          {isAdmin && (
            <>
              <Link
                to={`/admin/doctors/${doctor._id}/edit`}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-yellow-400 text-yellow-600 hover:bg-yellow-50 transition"
                title="Edit doctor"
              >
                <FaRegEdit size={14} />
              </Link>

              <button
                onClick={() => handleDelete(doctor._id)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-red-400 text-red-600 hover:bg-red-50 transition"
                title="Delete doctor"
              >
                <FaTrash size={14} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default DoctorCard;
