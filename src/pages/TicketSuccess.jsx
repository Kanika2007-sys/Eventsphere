import { QRCodeCanvas } from "qrcode.react";
import html2canvas from "html2canvas";
import { Link, useLocation } from "react-router-dom";

function TicketSuccess() {
  const location = useLocation();

  // ✅ Get data from booking page
  const {
    eventName = "Event",
    venue = "Venue not specified",
    ticketType = "Standard",
  } = location.state || {};

  const ticketId = "EVT-" + Math.floor(100000 + Math.random() * 900000);

  // Download Ticket Function
  const downloadTicket = async () => {
    const ticketElement = document.getElementById("ticket-card");

    const canvas = await html2canvas(ticketElement);
    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = image;
    link.download = `${ticketId}.png`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">

      <div
        id="ticket-card"
        className="bg-white border border-gray-200 rounded-3xl shadow-lg p-10 w-full max-w-md text-center"
      >

        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center text-4xl mb-6">
          ✅
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Payment Successful
        </h1>

        <p className="text-gray-500 mb-8">
          Your ticket has been confirmed.
        </p>

        {/* QR Code */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white border rounded-2xl">
            <QRCodeCanvas value={ticketId} size={220} />
          </div>
        </div>

        {/* Ticket Details */}
        <div className="space-y-4 text-left">

          <div className="flex justify-between">
            <span className="text-gray-500">Event</span>
            <span className="font-semibold text-gray-900">
              {eventName}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Ticket ID</span>
            <span className="font-semibold text-purple-600">
              {ticketId}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Venue</span>
            <span className="font-semibold text-gray-900">
              {venue}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Ticket Type</span>
            <span className="font-semibold text-gray-900">
              {ticketType}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Status</span>
            <span className="font-semibold text-green-600">
              Confirmed
            </span>
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-8 space-y-4">

          <button
            onClick={downloadTicket}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl text-lg font-semibold transition"
          >
            Download Ticket
          </button>

          <Link to="/tickets">
            <button className="w-full border border-gray-300 hover:bg-gray-100 py-4 rounded-2xl text-lg font-semibold transition">
              View Ticket History
            </button>
          </Link>

          <Link to="/">
            <button className="w-full bg-gray-900 hover:bg-black text-white py-4 rounded-2xl text-lg font-semibold transition">
              Back to Events
            </button>
          </Link>

        </div>

      </div>
    </div>
  );
}

export default TicketSuccess;