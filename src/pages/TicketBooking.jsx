import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import Header from "../components/Header";

import { useApp } from "../context/AppContext";

function TicketBooking() {

  const navigate = useNavigate();

  const location = useLocation();

  const {
    tickets,
    coupons,
    addMyTicket,
    updateTicketSales,
    addUserInterest,
    addSearchHistory,
  } = useApp();

  const selectedEvent =
    location.state?.event;

  /* =========================
     EVENT DATA
  ========================= */

  const eventData = {

    id:
      selectedEvent?.id ||
      Date.now(),

    title:
      selectedEvent?.name ||
      "Event",

    category:
      selectedEvent?.category ||
      "General",

    venue:
      selectedEvent?.venue ||
      selectedEvent?.category ||
      "Event Venue",

    date:
      selectedEvent?.date ||
      "Upcoming",

    image:
      selectedEvent?.banner ||
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",

    tickets: tickets.map((ticket) => ({

      id: ticket.id,

      type: ticket.name,

      price: ticket.price,

      available:
        ticket.capacity -
        (ticket.sold || 0)

    }))
  };

  /* =========================
     STATES
  ========================= */

  const [selectedTickets, setSelectedTickets] =
    useState({});

  const [couponCode, setCouponCode] =
    useState("");

  const [discount, setDiscount] =
    useState(0);

  const [couponMessage, setCouponMessage] =
    useState("");

  /* =========================
     TRACK USER SEARCH
  ========================= */

  const trackSearch = () => {

    addSearchHistory(
      eventData.title
    );

    addUserInterest(
      eventData.category
    );
  };

  /* =========================
     QUANTITY HANDLER
  ========================= */

  const handleQuantity = (
    ticketId,
    action
  ) => {

    setSelectedTickets((prev) => {

      const current =
        prev[ticketId] || 0;

      const ticket =
        eventData.tickets.find(
          (t) => t.id === ticketId
        );

      // Increase
      if (
        action === "increase" &&
        current < ticket.available
      ) {

        return {
          ...prev,
          [ticketId]: current + 1
        };
      }

      // Decrease
      if (
        action === "decrease" &&
        current > 0
      ) {

        return {
          ...prev,
          [ticketId]: current - 1
        };
      }

      return prev;
    });
  };

  /* =========================
     SUBTOTAL
  ========================= */

  const subtotal =
    eventData.tickets.reduce(
      (total, ticket) => {

        return (
          total +
          (selectedTickets[ticket.id] || 0) *
          ticket.price
        );
      },
      0
    );

  /* =========================
     APPLY COUPON
  ========================= */

  const applyCoupon = () => {

    if (!couponCode) {

      setCouponMessage(
        "Please enter a coupon code"
      );

      setDiscount(0);

      return;
    }

    // Find matching coupon
    const matchedCoupon =
      coupons.find(
        (coupon) =>
          coupon.code.toLowerCase() ===
          couponCode.toLowerCase()
      );

    // Invalid coupon
    if (!matchedCoupon) {

      setCouponMessage(
        "Invalid Coupon ❌"
      );

      setDiscount(0);

      return;
    }

    // Check active status
    if (
      matchedCoupon.status !==
      "Active"
    ) {

      setCouponMessage(
        "This coupon is not active ❌"
      );

      setDiscount(0);

      return;
    }

    // Check expiry
    const today = new Date();

    const expiryDate =
      new Date(
        matchedCoupon.expiry
      );

    if (expiryDate < today) {

      setCouponMessage(
        "Coupon Expired ❌"
      );

      setDiscount(0);

      return;
    }

    let calculatedDiscount = 0;

    // Percentage
    if (
      matchedCoupon.type ===
      "Percentage"
    ) {

      const percent =
        parseFloat(
          matchedCoupon.discount
        );

      calculatedDiscount =
        subtotal *
        (percent / 100);
    }

    // Fixed
    else if (
      matchedCoupon.type ===
      "Fixed"
    ) {

      calculatedDiscount =
        parseFloat(
          matchedCoupon.discount
        );
    }

    // Prevent negative total
    if (
      calculatedDiscount >
      subtotal
    ) {

      calculatedDiscount =
        subtotal;
    }

    setDiscount(
      calculatedDiscount
    );

    setCouponMessage(
      `${matchedCoupon.code} Applied Successfully 🎉`
    );
  };

  /* =========================
     FINAL TOTAL
  ========================= */

  const finalTotal =
    subtotal - discount;

  /* =========================
     PAYMENT
  ========================= */

  const handlePayment = () => {

    if (finalTotal <= 0) {

      alert(
        "Please select at least one ticket"
      );

      return;
    }

    const options = {

      key: "rzp_test_SsfP3ZVI3M3hny",

      amount: Math.round(
        finalTotal * 100
      ),

      currency: "INR",

      name: "EventSphere",

      description:
        "Event Ticket Booking",

      image:
        "https://cdn-icons-png.flaticon.com/512/747/747376.png",

      handler: function (response) {

        // TRACK USER INTERESTS
        trackSearch();

        // SAVE ALL SELECTED TICKETS
        eventData.tickets.forEach((ticket) => {

          const quantity =
            selectedTickets[ticket.id] || 0;

          if (quantity > 0) {

            // UPDATE SOLD COUNT
            updateTicketSales(
              ticket.id,
              quantity
            );

            // ADD TO MY TICKETS
            addMyTicket({

              eventId:
                eventData.id,

              eventName:
                eventData.title,

              eventCategory:
                eventData.category,

              venue:
                eventData.venue,

              date:
                eventData.date,

              image:
                eventData.image,

              ticketType:
                ticket.type,

              quantity,

              price:
                ticket.price,

              amount:
                ticket.price *
                quantity,

              paymentId:
                response.razorpay_payment_id,

              userName:
                "Sree",

              status:
                "Booked",
            });

            // ADD MORE AI INTERESTS
            addUserInterest(
              eventData.category
            );

            addUserInterest(
              ticket.type
            );
          }
        });

        // RESET STATES
        setSelectedTickets({});

        setDiscount(0);

        setCouponCode("");

        setCouponMessage("");

        console.log(response);

        navigate("/success");
      },

      prefill: {
        name: "Sree",
        email: "sree@example.com",
        contact: "9876543210"
      },

      theme: {
        color: "#7C3AED"
      }
    };

    const razorpay =
      new window.Razorpay(options);

    razorpay.open();
  };

  return (

    <div className="min-h-screen bg-[#F8FAFC] p-6">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <Header />

        {/* Event Info */}
        <div className="mt-10 mb-10">

          <h1 className="text-5xl font-bold text-gray-900 mb-3">

            {eventData.title}

          </h1>

          <p className="text-gray-500 text-lg">

            {eventData.venue}
            {" • "}
            {eventData.date}

          </p>

          <div className="mt-4 inline-flex items-center bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold">

            {eventData.category}

          </div>

        </div>

        {/* Tickets */}
        <div className="grid gap-6">

          {eventData.tickets.map(
            (ticket) => (

              <div
                key={ticket.id}
                className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm flex items-center justify-between hover:shadow-md transition"
              >

                {/* Left */}
                <div>

                  <h2 className="text-3xl font-semibold text-gray-900">

                    {ticket.type}

                  </h2>

                  <p className="text-purple-600 text-2xl mt-2 font-bold">

                    ₹{ticket.price}

                  </p>

                  <p className="text-gray-500 mt-1">

                    {
                      ticket.available === 0 ? (

                        <span className="text-red-500 font-semibold">

                          Sold Out

                        </span>

                      ) : (

                        <span>

                          {ticket.available}
                          {" "}seats left

                        </span>
                      )
                    }

                  </p>

                </div>

                {/* Quantity */}
                <div className="flex items-center gap-4">

                  <button
                    onClick={() =>
                      handleQuantity(
                        ticket.id,
                        "decrease"
                      )
                    }
                    className="bg-gray-200 hover:bg-gray-300 w-10 h-10 rounded-full text-xl font-bold transition"
                  >
                    -
                  </button>

                  <span className="text-2xl font-bold text-gray-900">

                    {
                      selectedTickets[
                        ticket.id
                      ] || 0
                    }

                  </span>

                  <button
                    disabled={
                      selectedTickets[
                        ticket.id
                      ] >=
                      ticket.available
                    }
                    onClick={() =>
                      handleQuantity(
                        ticket.id,
                        "increase"
                      )
                    }
                    className={`w-10 h-10 rounded-full text-xl font-bold transition
                    ${
                      selectedTickets[
                        ticket.id
                      ] >=
                      ticket.available
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-purple-600 hover:bg-purple-700 text-white"
                    }`}
                  >
                    +
                  </button>

                </div>

              </div>
            )
          )}

        </div>

        {/* Order Summary */}
        <div className="mt-10 bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

          <h2 className="text-3xl font-bold text-gray-900 mb-6">

            Order Summary

          </h2>

          {/* Tickets */}
          <div className="space-y-4">

            {eventData.tickets.map(
              (ticket) => {

                const quantity =
                  selectedTickets[
                    ticket.id
                  ] || 0;

                if (quantity === 0)
                  return null;

                return (

                  <div
                    key={ticket.id}
                    className="flex justify-between text-lg"
                  >

                    <span className="text-gray-700">

                      {ticket.type}
                      {" × "}
                      {quantity}

                    </span>

                    <span className="font-semibold text-gray-900">

                      ₹
                      {ticket.price *
                        quantity}

                    </span>

                  </div>
                );
              }
            )}

          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* Coupon */}
          <div className="mb-6">

            <h3 className="text-xl font-semibold mb-3 text-gray-900">

              Apply Coupon

            </h3>

            <div className="flex gap-4">

              <input
                type="text"
                placeholder="Enter Coupon Code"
                value={couponCode}
                onChange={(e) =>
                  setCouponCode(
                    e.target.value
                  )
                }
                className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
              />

              <button
                onClick={applyCoupon}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 rounded-xl font-semibold"
              >

                Apply

              </button>

            </div>

            {couponMessage && (

              <p className="mt-3 text-sm text-purple-600 font-medium">

                {couponMessage}

              </p>

            )}

          </div>

          {/* Pricing */}
          <div className="space-y-3">

            <div className="flex justify-between text-lg">

              <span className="text-gray-600">

                Subtotal

              </span>

              <span className="font-semibold">

                ₹{subtotal}

              </span>

            </div>

            <div className="flex justify-between text-lg">

              <span className="text-gray-600">

                Discount

              </span>

              <span className="font-semibold text-green-600">

                - ₹{discount}

              </span>

            </div>

          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* Total */}
          <div className="flex items-center justify-between">

            <h3 className="text-2xl font-bold text-gray-900">

              Final Total

            </h3>

            <p className="text-3xl font-bold text-purple-600">

              ₹{finalTotal}

            </p>

          </div>

          {/* Checkout */}
          <button
            onClick={handlePayment}
            className="mt-8 w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl text-xl font-semibold transition"
          >

            Proceed to Checkout

          </button>

        </div>

      </div>

    </div>
  );
}

export default TicketBooking;