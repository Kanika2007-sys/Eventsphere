import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Header from "../components/Header";

function Events() {
  const { events } = useApp();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* HEADER */}
      <Header />

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">

          <h1 className="text-6xl font-extrabold">
            Discover Amazing Events 🎉
          </h1>

          <p className="text-xl mt-4 text-white/90 max-w-2xl">
            Explore tech summits, workshops, hackathons, and creative events happening around you.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-white text-purple-700 px-6 py-3 rounded-2xl font-semibold">
              Explore Now
            </button>

            <button className="border border-white px-6 py-3 rounded-2xl font-semibold">
              Trending Events
            </button>
          </div>

        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto p-8">

        {/* SECTION TITLE */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            Upcoming Events
          </h2>

          <p className="text-gray-500 text-lg mt-2">
            Hand-picked experiences you might love
          </p>
        </div>

        {/* EVENTS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >

              {/* IMAGE */}
              <img
                src={
                  event.banner ||
                  "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"
                }
                alt={event.name}
                className="w-full h-52 object-cover"
              />

              {/* CONTENT */}
              <div className="p-6">

                {/* TOP BADGES */}
                <div className="flex items-center justify-between">

                  <span className="bg-purple-100 text-purple-700 text-sm font-semibold px-3 py-1 rounded-full">
                    {event.category}
                  </span>

                  <span className="text-sm text-gray-500">
                    📅 {event.date}
                  </span>

                </div>

                {/* TITLE */}
                <h2 className="text-2xl font-bold text-gray-900 mt-5">
                  {event.name}
                </h2>

                {/* INFO */}
                <div className="mt-4 space-y-1 text-gray-500">
                  <p>🎟 Capacity: {event.capacity}</p>
                  <p>🔥 Tickets Sold: {event.sold}</p>
                  <p>📍 City: {event.city}</p>
                </div>

                {/* BUTTON */}
                <button
                  onClick={() =>
                    navigate("/ticket-booking", {
                      state: { event }
                    })
                  }
                  className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-2xl font-semibold transition"
                >
                  Book Tickets
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Events;