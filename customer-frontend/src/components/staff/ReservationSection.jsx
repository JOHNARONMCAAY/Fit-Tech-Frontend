import React, { useState } from "react";

const INITIAL_RESERVATIONS = [
  {
    id: 1,
    customer: "Sarah Johnson",
    date: "2024-01-15",
    time: "10:00 AM",
    status: "confirmed",
  },
  {
    id: 2,
    customer: "Michael Chen",
    date: "2024-01-15",
    time: "02:00 PM",
    status: "confirmed",
  },
  {
    id: 3,
    customer: "Jessica Lee",
    date: "2024-01-16",
    time: "11:30 AM",
    status: "pending",
  },
  {
    id: 4,
    customer: "David Smith",
    date: "2024-01-17",
    time: "03:00 PM",
    status: "pending",
  },
  {
    id: 5,
    customer: "Amanda Brown",
    date: "2024-01-12",
    time: "01:00 PM",
    status: "cancelled",
  },
];

export default function ReservationSection({ setCurrentSection }) {
  const [reservations, setReservations] = useState(INITIAL_RESERVATIONS);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReservation, setNewReservation] = useState({
    customer: "",
    date: "",
    time: "",
    status: "pending",
  });

  const handleAddReservation = (e) => {
    e.preventDefault();
    if (newReservation.customer && newReservation.date && newReservation.time) {
      setReservations([
        ...reservations,
        {
          id: Math.max(...reservations.map((r) => r.id), 0) + 1,
          ...newReservation,
        },
      ]);
      setNewReservation({ customer: "", date: "", time: "", status: "pending" });
      setShowAddForm(false);
    }
  };

  const updateStatus = (id, status) => {
    setReservations(reservations.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const handleDelete = (id) => {
    setReservations(reservations.filter((r) => r.id !== id));
  };

  const confirmedCount = reservations.filter((r) => r.status === "confirmed").length;
  const pendingCount = reservations.filter((r) => r.status === "pending").length;
  const cancelledCount = reservations.filter((r) => r.status === "cancelled").length;

  const getStatusStyles = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700 border border-green-300";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border border-yellow-300";
      case "cancelled":
        return "bg-red-100 text-red-700 border border-red-300";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Main Content */}
      <main className="px-6 py-8 mx-auto max-w-7xl">
        <div className="space-y-8">
          {/* Section Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold text-gray-900">Reservation Management</h2>
              <p className="mt-2 text-gray-600">Manage customer bookings and appointments</p>
            </div>
            <button
              onClick={() => setCurrentSection("dashboard")}
              className="px-6 py-2 font-medium text-gray-900 transition-colors bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              ← Back
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-3">
            <div className="p-6 transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Confirmed</p>
                  <p className="mt-2 text-3xl font-bold text-green-600">{confirmedCount}</p>
                </div>
                <div className="text-2xl text-green-400">✓</div>
              </div>
            </div>

            <div className="p-6 transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="mt-2 text-3xl font-bold text-yellow-600">{pendingCount}</p>
                </div>
                <div className="text-2xl text-yellow-400">⏳</div>
              </div>
            </div>

            <div className="p-6 transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Cancelled</p>
                  <p className="mt-2 text-3xl font-bold text-red-600">{cancelledCount}</p>
                </div>
                <div className="text-2xl text-red-400">✕</div>
              </div>
            </div>
          </div>

          {/* Add Reservation Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-6 py-3 font-semibold text-gray-900 transition-shadow rounded-lg shadow-md bg-gradient-to-r from-yellow-400 to-yellow-500 hover:shadow-lg"
            >
              + Add Reservation
            </button>
          </div>

          {/* Add Reservation Form */}
          {showAddForm && (
            <div className="p-8 bg-white border border-gray-200 shadow-md rounded-xl">
              <h3 className="mb-6 text-xl font-bold text-gray-900">Add New Reservation</h3>
              <form onSubmit={handleAddReservation} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Customer Name"
                  value={newReservation.customer}
                  onChange={(e) => setNewReservation({ ...newReservation, customer: e.target.value })}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  required
                />
                <input
                  type="date"
                  value={newReservation.date}
                  onChange={(e) => setNewReservation({ ...newReservation, date: e.target.value })}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  required
                />
                <input
                  type="time"
                  value={newReservation.time}
                  onChange={(e) => setNewReservation({ ...newReservation, time: e.target.value })}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-3 font-semibold text-gray-900 transition-colors bg-yellow-400 rounded-lg md:col-span-2 hover:bg-yellow-500"
                >
                  Add Reservation
                </button>
              </form>
            </div>
          )}

          {/* Reservation Table */}
          <div className="overflow-hidden bg-white border border-gray-200 shadow-md rounded-xl">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-yellow-50 to-gray-50">
              <h3 className="text-lg font-bold text-gray-900">
                All Reservations ({reservations.length})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-6 py-4 text-sm font-semibold text-left text-gray-900">Customer</th>
                    <th className="px-6 py-4 text-sm font-semibold text-left text-gray-900">Date</th>
                    <th className="px-6 py-4 text-sm font-semibold text-left text-gray-900">Time</th>
                    <th className="px-6 py-4 text-sm font-semibold text-left text-gray-900">Status</th>
                    <th className="px-6 py-4 text-sm font-semibold text-center text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((reservation) => (
                    <tr
                      key={reservation.id}
                      className="transition-colors border-b border-gray-200 hover:bg-yellow-50"
                    >
                      <td className="px-6 py-4 font-medium text-gray-900">{reservation.customer}</td>
                      <td className="px-6 py-4 text-gray-600">{reservation.date}</td>
                      <td className="px-6 py-4 text-gray-600">{reservation.time}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusStyles(
                            reservation.status
                          )}`}
                        >
                          {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <select
                            value={reservation.status}
                            onChange={(e) =>
                              updateStatus(reservation.id, e.target.value)
                            }
                            className="px-2 py-1 text-sm font-medium bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <button
                            onClick={() => handleDelete(reservation.id)}
                            className="px-3 py-1 text-sm font-medium text-red-700 transition-colors bg-red-100 rounded-lg hover:bg-red-200"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
