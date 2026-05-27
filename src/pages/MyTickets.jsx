import Header from "../components/Header";
import { QRCodeCanvas } from "qrcode.react";
import html2canvas from "html2canvas";

import { useApp } from "../context/AppContext";

function MyTickets() {

  const {
    myTickets,
    requestRefund
  } = useApp();

  // Download Ticket
  const downloadTicket = async (ticketId) => {

    const ticketElement =
      document.getElementById(ticketId);

    const canvas =
      await html2canvas(ticketElement);

    const image =
      canvas.toDataURL("image/png");

    const link =
      document.createElement("a");

    link.href = image;

    link.download = `${ticketId}.png`;

    link.click();
  };

  // Refund Request
  const handleRefund = (ticket) => {

    const reason = prompt(
      "Enter refund reason"
    );

    if (!reason) return;

    // FIXED
    requestRefund(ticket.id, reason);

    alert(
      "Refund request submitted successfully"
    );
  };

  return (

    <div className="min-h-screen bg-[#F8FAFC] p-6">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <Header />

        {/* Page Title */}
        <div className="mt-10 mb-8">

          <h1 className="text-5xl font-bold text-gray-900">

            My Tickets

          </h1>

          <p className="text-gray-500 mt-3 text-lg">

            View all your purchased event tickets

          </p>

        </div>

        {/* Empty State */}
        {myTickets.length === 0 && (

          <div className="bg-white border border-gray-200 rounded-3xl p-10 text-center">

            <h2 className="text-3xl font-bold text-gray-900">

              No Tickets Found

            </h2>

            <p className="text-gray-500 mt-3">

              You have not booked any tickets yet.

            </p>

          </div>
        )}

        {/* Tickets Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {myTickets.map((ticket) => (

            <div
              id={ticket.id}
              key={ticket.id}
              className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition"
            >

              {/* Event Info */}
              <div className="mb-6">

                <h2 className="text-3xl font-bold text-gray-900">

                  {ticket.eventName}

                </h2>

                <p className="text-gray-500 mt-2">

                  {ticket.venue}

                </p>

                <p className="text-gray-500">

                  {ticket.date}

                </p>

              </div>

              {/* Ticket Type */}
              <div className="flex items-center justify-between mb-6">

                <div>

                  <p className="text-gray-500 text-sm">

                    Ticket Type

                  </p>

                  <h3 className="text-xl font-semibold text-purple-600">

                    {ticket.ticketType}

                  </h3>

                </div>

                <div>

                  <p className="text-gray-500 text-sm">

                    Price

                  </p>

                  <h3 className="text-xl font-bold text-gray-900">

                    ₹{ticket.price}

                  </h3>

                </div>

              </div>

              {/* Quantity */}
              <div className="mb-6">

                <p className="text-gray-500 text-sm">

                  Quantity

                </p>

                <h3 className="text-xl font-bold text-gray-900">

                  {ticket.quantity}

                </h3>

              </div>

              {/* Status */}
              <div className="mb-6">

                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold
                  ${
                    ticket.status ===
                    "Refund Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : ticket.status ===
                        "Approved Refund"
                      ? "bg-green-100 text-green-700"
                      : ticket.status ===
                        "Refund Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-purple-100 text-purple-700"
                  }`}
                >

                  {ticket.status}

                </span>

              </div>

              {/* QR Code */}
              {ticket.status !==
                "Approved Refund" && (

                <div className="flex justify-center mb-6">

                  <div className="border border-gray-200 rounded-2xl p-4 bg-white">

                    <QRCodeCanvas
                      value={ticket.id.toString()}
                      size={180}
                    />

                  </div>

                </div>

              )}

              {/* Ticket ID */}
              <div className="text-center mb-6">

                <p className="text-gray-500 text-sm">

                  Ticket ID

                </p>

                <h3 className="text-lg font-bold text-purple-600">

                  {ticket.id}

                </h3>

              </div>

              {/* Refund Success */}
              {ticket.status ===
                "Approved Refund" && (

                <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">

                  <p className="text-green-700 font-semibold text-center">

                    ₹{ticket.amount} refunded successfully

                  </p>

                </div>

              )}

              {/* Refund Rejected */}
              {ticket.status ===
                "Refund Rejected" && (

                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">

                  <p className="text-red-700 font-semibold text-center">

                    Refund request rejected

                  </p>

                </div>

              )}

              {/* Buttons */}
              <div className="flex gap-4">

                {/* Download */}
                {ticket.status !==
                  "Approved Refund" && (

                  <button
                    onClick={() =>
                      downloadTicket(ticket.id)
                    }
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-2xl font-semibold transition"
                  >

                    Download

                  </button>

                )}

                {/* Share */}
                {ticket.status !==
                  "Approved Refund" && (

                  <button className="flex-1 border border-gray-300 hover:bg-gray-100 py-3 rounded-2xl font-semibold transition">

                    Share

                  </button>

                )}

              </div>

              {/* Refund Button */}
              {ticket.status ===
                "Booked" && (

                <button
                  onClick={() =>
                    handleRefund(ticket)
                  }
                  className="mt-5 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-2xl font-semibold transition"
                >

                  Request Refund

                </button>

              )}

              {/* Pending Refund */}
              {ticket.status ===
                "Refund Pending" && (

                <button
                  disabled
                  className="mt-5 w-full bg-yellow-400 text-white py-3 rounded-2xl font-semibold cursor-not-allowed"
                >

                  Refund Request Pending

                </button>

              )}

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default MyTickets;