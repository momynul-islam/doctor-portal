import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";

import { getDoctor } from "../services/apiDoctors";
import { useAuth } from "../hooks/useAuth";
import Spinner from "../components/Spinner";

/* Helper */
function formatTime(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, "0")} ${ampm}`;
}

export default function DoctorDetails() {
  const { id } = useParams();
  const { isAdmin } = useAuth();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDoctor() {
      try {
        const res = await getDoctor(id);
        setDoctor(res.data);
      } catch {
        toast.error("Doctor not found");
      } finally {
        setLoading(false);
      }
    }
    fetchDoctor();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="text-center py-16 text-gray-500">Doctor not found</div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* ===== Profile Card ===== */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
          {/* Photo */}
          <img
            src={doctor.photo?.url || "/doctor-placeholder.png"}
            alt={doctor.name}
            className="w-40 h-40 rounded-full object-cover border-4 border-blue-100"
          />

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-800">{doctor.name}</h1>
            <p className="text-gray-600 mt-1">{doctor.designation}</p>
            <p className="text-sm text-gray-500">{doctor.department}</p>

            {/* Admin action */}
            {isAdmin && (
              <Link
                to={`/admin/doctors/${doctor._id}/edit`}
                className="inline-block mt-4 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition"
              >
                Edit Doctor
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ===== Details Grid ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Specializations */}
          <Section title="Specializations">
            <div className="flex flex-wrap gap-2">
              {doctor.specialization.map((sp, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-700"
                >
                  {sp}
                </span>
              ))}
            </div>
          </Section>

          {/* Qualifications */}
          {doctor.qualifications?.length > 0 && (
            <Section title="Qualifications">
              <ul className="space-y-2 text-gray-700">
                {doctor.qualifications.map((q, idx) => (
                  <li
                    key={idx}
                    className="flex flex-col sm:flex-row sm:justify-between border-b pb-2"
                  >
                    <span className="font-medium">{q.degree}</span>
                    <span className="text-sm text-gray-500">
                      {q.institution} ({q.year})
                    </span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* Weekly Schedule */}
          <Section title="Weekly Schedule">
            {doctor.weeklySchedule.length === 0 ? (
              <p className="text-gray-500">No schedule available</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {doctor.weeklySchedule.map((day) => (
                  <div
                    key={day.dayOfWeek}
                    className="rounded-lg border bg-gray-50 p-4"
                  >
                    <h3 className="font-semibold text-gray-700 mb-2">
                      {day.dayOfWeek}
                    </h3>

                    {day.slots.length === 0 ? (
                      <p className="text-sm text-gray-500">
                        No slots available
                      </p>
                    ) : (
                      <ul className="space-y-1 text-sm text-gray-600">
                        {day.slots.map((slot, idx) => (
                          <li key={idx} className="flex justify-between">
                            <span>
                              {formatTime(slot.startTime)} –{" "}
                              {formatTime(slot.endTime)}
                            </span>
                            <span className="text-xs text-gray-400">
                              {slot.sessionType}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Section>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Experience */}
          <div className="rounded-xl bg-blue-50 border border-blue-100 p-6 text-center">
            <p className="text-sm text-blue-600 font-medium">Experience</p>
            <p className="text-4xl font-bold text-blue-700 mt-2">
              {doctor.experience}
            </p>
            <p className="text-sm text-blue-600">Years</p>
          </div>

          {/* Quick Info */}
          <div className="rounded-xl bg-white border p-6">
            <h3 className="font-semibold text-gray-700 mb-3">Department</h3>
            <p className="text-gray-600">{doctor.department}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== Reusable Section ===== */
function Section({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">{title}</h2>
      {children}
    </div>
  );
}
