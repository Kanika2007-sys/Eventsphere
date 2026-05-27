import Header from "../components/Header";

import { useApp } from "../context/AppContext";

function RefundAttendees() {

  const {
    refunds,
    updateRefundStatus
  } = useApp();

  return (

    <div className="min-h-screen bg-[#F8FAFC] p-6">

      <div className="max-w-7xl mx-auto">

        <Header />

        {/* Page Title */}
        <div className="mt-10 mb-8">

          <h1 className="text-5xl font-bold text-gray-900">

            Refund Requests

          </h1>

          <p className="text-gray-500 mt-3 text-lg">

            Manage attendee refund requests

          </p>

        </div>

        {/* Empty */}
        {refunds.length === 0 && (

          <div className="bg-white border border-gray-200 rounded-3xl p-10 text-center">

            <h2 className="text-3xl font-bold text-gray-900">

              No Refund Requests

            </h2>

            <p className="text-gray-500 mt-3">

              Refund requests will appear here.

            </p>

          </div>
        )}

        {/* Refund List */}
        <div className="grid gap-6">

          {refunds.map((refund) => (

            <div
              key={refund.id}
              className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm"
            >

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* Left */}
                <div>

                  <h2 className="text-3xl font-bold text-gray-900">

                    {refund.eventName}

                  </h2>

                  <p className="text-gray-500 mt-2">

                    Ticket Holder:
                    {" "}
                    <span className="font-semibold text-gray-800">

                      {refund.userName}

                    </span>

                  </p>

                  <p className="text-gray-500 mt-2">

                    Ticket Type:
                    {" "}
                    <span className="font-semibold text-purple-600">

                      {refund.ticketType}

                    </span>

                  </p>

                  <p className="text-gray-500 mt-2">

                    Refund Amount:
                    {" "}
                    <span className="font-bold text-green-600">

                      ₹{refund.amount}

                    </span>

                  </p>

                  <div className="mt-4 bg-gray-100 rounded-2xl p-4">

                    <p className="text-sm text-gray-500 mb-1">

                      Refund Reason

                    </p>

                    <p className="text-gray-800">

                      {refund.reason}

                    </p>

                  </div>

                </div>

                {/* Right */}
                <div className="flex flex-col items-start lg:items-end gap-4">

                  {/* Status */}
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold
                    ${
                      refund.status ===
                      "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : refund.status ===
                          "Approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >

                    {refund.status}

                  </span>

                  {/* Buttons */}
                  {refund.status ===
                    "Pending" && (

                    <div className="flex gap-4">

                      <button
                        onClick={() =>
                          updateRefundStatus(
                            refund.id,
                            "Approved"
                          )
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl font-semibold transition"
                      >

                        Approve

                      </button>

                      <button
                        onClick={() =>
                          updateRefundStatus(
                            refund.id,
                            "Rejected"
                          )
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-2xl font-semibold transition"
                      >

                        Reject

                      </button>

                    </div>

                  )}

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default RefundAttendees;