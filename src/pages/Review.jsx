import { useState } from "react";
import Header from "../components/Header";
import { useApp } from "../context/AppContext";

function Review() {

  // ✅ GLOBAL REVIEWS
  const { reviews, addReview } = useApp();

  // FORM STATES
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  // ✅ SAFE AVERAGE RATING
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, r) => total + r.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : 0;

  /* =========================
     SUBMIT REVIEW
  ========================= */

  const handleSubmit = () => {

    if (!name || !role || !comment) {
      alert("Please fill all fields");
      return;
    }

    // ✅ ADD TO GLOBAL CONTEXT
    addReview({
      name,
      role,
      rating,
      comment,
      event: "EventSphere Event",
    });

    // RESET FORM
    setName("");
    setRole("");
    setRating(5);
    setComment("");

    alert("Review submitted successfully ⭐");
  };

  return (

    <div className="min-h-screen bg-[#F8FAFC] p-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <Header />

        {/* TOP SECTION */}
        <div className="mt-10">

          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold text-sm">
            ⭐ COMMUNITY FEEDBACK
          </div>

          <h1 className="text-6xl font-bold text-gray-900 mt-6">
            Event Reviews
          </h1>

          <p className="text-gray-500 text-2xl mt-4">
            See what attendees are saying about the event
          </p>

          {/* ATTENDEE AVATARS */}
          <div className="flex items-center gap-5 mt-8">

            <div className="flex -space-x-3">

              <div className="w-14 h-14 rounded-full bg-gray-300 border-4 border-white"></div>

              <div className="w-14 h-14 rounded-full bg-gray-400 border-4 border-white"></div>

              <div className="w-14 h-14 rounded-full bg-gray-500 border-4 border-white"></div>

              <div className="w-14 h-14 rounded-full bg-purple-600 border-4 border-white flex items-center justify-center text-white font-bold text-lg">
                {reviews.length}+
              </div>

            </div>

            <p className="text-gray-600 text-xl">

              Join{" "}

              <span className="font-bold text-gray-900">
                {reviews.length}+
              </span>

              {" "}attendees who shared their experience

            </p>

          </div>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          {/* TOTAL REVIEWS */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition">

            <div className="flex items-center gap-5">

              <div className="w-20 h-20 rounded-3xl bg-purple-100 flex items-center justify-center text-4xl">
                💬
              </div>

              <div>

                <p className="text-gray-500 text-lg">
                  Total Reviews
                </p>

                <h2 className="text-5xl font-bold text-purple-600 mt-2">
                  {reviews.length}
                </h2>

              </div>

            </div>

          </div>

          {/* SATISFACTION */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition">

            <div className="flex items-center gap-5">

              <div className="w-20 h-20 rounded-3xl bg-green-100 flex items-center justify-center text-4xl">
                📈
              </div>

              <div>

                <p className="text-gray-500 text-lg">
                  Satisfaction Rate
                </p>

                <h2 className="text-5xl font-bold text-green-500 mt-2">
                  98%
                </h2>

              </div>

            </div>

          </div>

          {/* RETURNING */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition">

            <div className="flex items-center gap-5">

              <div className="w-20 h-20 rounded-3xl bg-orange-100 flex items-center justify-center text-4xl">
                👥
              </div>

              <div>

                <p className="text-gray-500 text-lg">
                  Returning
                </p>

                <h2 className="text-5xl font-bold text-orange-500 mt-2">
                  87%
                </h2>

              </div>

            </div>

          </div>

          {/* AVERAGE RATING */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition">

            <div className="flex items-center gap-5">

              <div className="w-20 h-20 rounded-3xl bg-purple-100 flex items-center justify-center text-4xl">
                ⭐
              </div>

              <div>

                <p className="text-gray-500 text-lg">
                  Average Rating
                </p>

                <h2 className="text-5xl font-bold text-purple-600">
                  {averageRating}/5
                </h2>

              </div>

            </div>

          </div>

        </div>

        {/* REVIEW FORM */}
        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm mt-12">

          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Leave a Review
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {/* NAME */}
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="border border-gray-300 rounded-2xl px-5 py-4"
            />

            {/* ROLE */}
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Your Role"
              className="border border-gray-300 rounded-2xl px-5 py-4"
            />

          </div>

          {/* RATING */}
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-full mt-6 border border-gray-300 rounded-2xl px-5 py-4"
          >
            <option value={5}>⭐⭐⭐⭐⭐</option>
            <option value={4}>⭐⭐⭐⭐</option>
            <option value={3}>⭐⭐⭐</option>
            <option value={2}>⭐⭐</option>
            <option value={1}>⭐</option>
          </select>

          {/* COMMENT */}
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows="5"
            placeholder="Share your experience..."
            className="w-full mt-6 border border-gray-300 rounded-2xl px-5 py-4"
          />

          {/* SUBMIT BUTTON */}
          <button
            onClick={handleSubmit}
            className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-2xl"
          >
            Submit Review
          </button>

        </div>

        {/* REVIEW LIST */}
        <div className="grid gap-6 mt-12">

          {reviews.map((review) => (

            <div
              key={review.id}
              className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition"
            >

              <div className="flex items-start justify-between">

                {/* LEFT */}
                <div className="flex items-center gap-5">

                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
                    {review.name.charAt(0)}
                  </div>

                  <div>

                    <h2 className="text-2xl font-bold text-gray-900">
                      {review.name}
                    </h2>

                    <p className="text-purple-600 font-medium">
                      {review.role}
                    </p>

                  </div>

                </div>

                {/* STARS */}
                <div className="text-yellow-500 text-2xl">
                  {"⭐".repeat(review.rating)}
                </div>

              </div>

              {/* COMMENT */}
              <p className="text-gray-600 mt-6 text-lg">
                {review.comment}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Review;