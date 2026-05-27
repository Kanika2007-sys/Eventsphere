import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AppContext = createContext();

export function useApp() {
  return useContext(AppContext);
}

/* =========================
   INITIAL EVENTS
========================= */

const initialEvents = [
  {
    id: 1,
    name: "Global Tech Summit 2024",
    category: "Technology",
    description:
      "AI, Cloud and Startup Innovation Conference",
    city: "Chennai",
    date: "2026-09-15",
    status: "Published",
    sold: 850,
    capacity: 1000,
    revenue: 42491.5,
    banner:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
  },

  {
    id: 2,
    name: "Startup Weekend Masterclass",
    category: "Business",
    description:
      "Entrepreneurship and startup networking event",
    city: "Bangalore",
    date: "2026-10-02",
    status: "Published",
    sold: 320,
    capacity: 500,
    revenue: 12500,
    banner:
      "https://images.unsplash.com/photo-1511578314322-379afb476865",
  },

  {
    id: 3,
    name: "AI Hackathon 2026",
    category: "Technology",
    description:
      "24 hour AI innovation and coding challenge",
    city: "Hyderabad",
    date: "2026-08-20",
    status: "Published",
    sold: 700,
    capacity: 800,
    revenue: 18900,
    banner:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },

  {
    id: 4,
    name: "UI UX Design Workshop",
    category: "Design",
    description:
      "Modern product and interface design workshop",
    city: "Mumbai",
    date: "2026-07-28",
    status: "Published",
    sold: 250,
    capacity: 400,
    revenue: 8000,
    banner:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
];

/* =========================
   INITIAL ATTENDEES
========================= */

const initialAttendees = [
  {
    id: 1,
    name: "Eleanor Shellstrop",
    email: "eleanor@example.com",
    ticket: "VIP Pass",
    code: "EVT-0001",
    date: "2026-05-12",
    status: "Checked In",
    avatar: "https://i.pravatar.cc/150?u=1",
  },
];

/* =========================
   INITIAL REFUNDS
========================= */

const initialRefunds = [];

/* =========================
   INITIAL REVIEWS
========================= */

const initialReviews = [
  {
    id: 1,
    name: "Arjun Kumar",
    role: "Frontend Developer",
    event: "Global Tech Summit 2024",
    rating: 5,
    comment:
      "Amazing event! The sessions were super informative.",
    date: "2 days ago",
  },
];

/* =========================
   INITIAL MY TICKETS
========================= */

const initialMyTickets = [];

/* =========================
   APP PROVIDER
========================= */

export function AppProvider({ children }) {

  /* =========================
     STATES
  ========================= */

  const [events, setEvents] = useState(
    () =>
      JSON.parse(localStorage.getItem("es_events")) ||
      initialEvents
  );
  const [user, setUser] = useState(
  JSON.parse(localStorage.getItem("es_user")) || null
);

const [creator, setCreator] = useState(
  () => JSON.parse(localStorage.getItem("es_creator_user")) || null
);
  const [attendees, setAttendees] = useState(
    () =>
      JSON.parse(
        localStorage.getItem("es_attendees")
      ) || initialAttendees
  );

  const [refunds, setRefunds] = useState(
    () =>
      JSON.parse(localStorage.getItem("es_refunds")) ||
      initialRefunds
  );

  const [reviews, setReviews] = useState(
    () =>
      JSON.parse(localStorage.getItem("es_reviews")) ||
      initialReviews
  );

  const [myTickets, setMyTickets] = useState(
    () =>
      JSON.parse(
        localStorage.getItem("es_myTickets")
      ) || initialMyTickets
  );

  const [tickets, setTickets] = useState(
    () =>
      JSON.parse(localStorage.getItem("es_tickets")) || [
        {
          id: 1,
          name: "General Admission",
          price: 499,
          capacity: 1000,
          sold: 200,
          status: "Active",
        },

        {
          id: 2,
          name: "VIP Pass",
          price: 1499,
          capacity: 200,
          sold: 50,
          status: "Active",
        },
      ]
  );

  const [coupons, setCoupons] = useState(
    () =>
      JSON.parse(localStorage.getItem("es_coupons")) || [
        {
          id: 1,
          code: "EARLY2026",
          discount: "20",
          type: "Percentage",
          usage: 45,
          limit: 100,
          expiry: "2026-12-31",
          status: "Active",
        },
      ]
  );

  const [profile, setProfile] = useState(
    () =>
      JSON.parse(localStorage.getItem("es_profile")) || {
        name: "Admin User",
        email: "admin@eventsphere.com",
        bio: "We organize the best tech events.",
      }
  );

  /* =========================
     AI PERSONALISATION STATES
  ========================= */

  const [wishlist, setWishlist] = useState(
    () =>
      JSON.parse(localStorage.getItem("es_wishlist")) ||
      []
  );

  const [searchHistory, setSearchHistory] = useState(
    () =>
      JSON.parse(
        localStorage.getItem("es_searchHistory")
      ) || []
  );

  const [userInterests, setUserInterests] =
    useState(
      () =>
        JSON.parse(
          localStorage.getItem("es_userInterests")
        ) || ["Technology", "AI"]
    );

  /* =========================
     LOCAL STORAGE
  ========================= */

  useEffect(() => {
    localStorage.setItem(
      "es_events",
      JSON.stringify(events)
    );
  }, [events]);

  useEffect(() => {
    localStorage.setItem(
      "es_attendees",
      JSON.stringify(attendees)
    );
  }, [attendees]);

  useEffect(() => {
    localStorage.setItem(
      "es_refunds",
      JSON.stringify(refunds)
    );
  }, [refunds]);

  useEffect(() => {
    localStorage.setItem(
      "es_reviews",
      JSON.stringify(reviews)
    );
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(
      "es_myTickets",
      JSON.stringify(myTickets)
    );
  }, [myTickets]);

  useEffect(() => {
    localStorage.setItem(
      "es_tickets",
      JSON.stringify(tickets)
    );
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem(
      "es_coupons",
      JSON.stringify(coupons)
    );
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem(
      "es_profile",
      JSON.stringify(profile)
    );
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(
      "es_wishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(
      "es_searchHistory",
      JSON.stringify(searchHistory)
    );
  }, [searchHistory]);
  useEffect(() => {
  localStorage.setItem("es_creator_user", JSON.stringify(creator));
}, [creator]);


  useEffect(() => {
    localStorage.setItem(
      "es_userInterests",
      JSON.stringify(userInterests)
    );
  }, [userInterests]);

  useEffect(() => {
  localStorage.setItem("es_user", JSON.stringify(user));
}, [user]);

  /* =========================
     EVENT ACTIONS
  ========================= */

  const addEvent = (event) => {

    setEvents((prev) => [
      ...prev,
      {
        ...event,
        id: Date.now(),
      },
    ]);
  };

  const deleteEvent = (id) => {

    setEvents((prev) =>
      prev.filter((e) => e.id !== id)
    );
  };

const logout = () => {
  setUser(null);
  localStorage.removeItem("es_user");
};
const creatorLogout = () => {
  setCreator(null);
  localStorage.removeItem("es_creator_user");
};

  /* =========================
     REVIEW ACTIONS
  ========================= */

  const addReview = (review) => {

    setReviews((prev) => [
      {
        ...review,
        id: Date.now(),
        date: "Just now",
      },
      ...prev,
    ]);
  };

  /* =========================
     MY TICKETS + AI LEARNING
  ========================= */

  const addMyTicket = (ticketData) => {

    const newTicket = {

      id: Date.now(),

      ...ticketData,

      refundStatus: null,

      refunded: false,

      refundMessage: "",

      status: "Booked",
    };

    // SAVE TICKET
    setMyTickets((prev) => [
      ...prev,
      newTicket,
    ]);

    /* =========================
       AI LEARNING
    ========================= */

    // Learn category
    if (
      ticketData.category &&
      !userInterests.includes(
        ticketData.category
      )
    ) {

      setUserInterests((prev) => [
        ...prev,
        ticketData.category,
      ]);
    }

    // Learn event keywords
    if (ticketData.eventName) {

      const keywords =
        ticketData.eventName
          .toLowerCase()
          .split(" ");

      setSearchHistory((prev) => [

        ...keywords,

        ...prev,

      ].slice(0, 15));
    }
  };

  /* =========================
     REFUND REQUEST
  ========================= */

  const requestRefund = (
    ticketId,
    reason
  ) => {

    const ticket = myTickets.find(
      (t) => t.id === ticketId
    );

    if (!ticket) return;

    if (ticket.refundStatus === "Pending") {
      return;
    }

    const newRefund = {

      id: `REF-${Date.now()}`,

      attendee: ticket.name || "User",

      event: ticket.eventName,

      amount: ticket.amount,

      date: new Date().toISOString(),

      reason,

      status: "Pending",

      ticketId,

      ticketType: ticket.ticketType,

      quantity: ticket.quantity,
    };

    setRefunds((prev) => [
      newRefund,
      ...prev,
    ]);

    setMyTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              refundStatus: "Pending",
              refundMessage:
                "Refund Request Sent",
            }
          : t
      )
    );
  };

  /* =========================
     UPDATE REFUND STATUS
  ========================= */

  const updateRefundStatus = (
    refundId,
    status
  ) => {

    const refund = refunds.find(
      (r) => r.id === refundId
    );

    if (!refund) return;

    setRefunds((prev) =>
      prev.map((r) =>
        r.id === refundId
          ? {
              ...r,
              status,
            }
          : r
      )
    );

    // APPROVED
    if (status === "Approved") {

      setMyTickets((prev) =>
        prev.map((t) =>
          t.id === refund.ticketId
            ? {
                ...t,
                refundStatus: "Approved",
                refunded: true,
                status: "Approved Refund",
                refundMessage:
                  "Money Refunded Successfully",
              }
            : t
        )
      );

      setTickets((prev) =>
        prev.map((ticket) => {

          if (
            ticket.name ===
            refund.ticketType
          ) {

            return {
              ...ticket,
              sold: Math.max(
                ticket.sold -
                  refund.quantity,
                0
              ),
            };
          }

          return ticket;
        })
      );
    }

    // REJECTED
    if (status === "Rejected") {

      setMyTickets((prev) =>
        prev.map((t) =>
          t.id === refund.ticketId
            ? {
                ...t,
                refundStatus: "Rejected",
                refundMessage:
                  "Refund Request Rejected",
              }
            : t
        )
      );
    }
  };

  /* =========================
     TICKET ACTIONS
  ========================= */

  const addTicket = (ticket) => {

    setTickets((prev) => [
      ...prev,
      {
        ...ticket,
        id: Date.now(),
        sold: 0,
      },
    ]);
  };

  const deleteTicket = (id) => {

    setTickets((prev) =>
      prev.filter((t) => t.id !== id)
    );
  };

  const updateTicketSales = (
    ticketId,
    quantity
  ) => {

    setTickets((prev) =>
      prev.map((ticket) => {

        if (ticket.id === ticketId) {

          return {
            ...ticket,
            sold:
              ticket.sold + quantity,
          };
        }

        return ticket;
      })
    );
  };

  /* =========================
     COUPON ACTIONS
  ========================= */

  const addCoupon = (coupon) => {

    setCoupons((prev) => [
      ...prev,
      {
        ...coupon,
        id: Date.now(),
        usage: 0,
      },
    ]);
  };

  const deleteCoupon = (id) => {

    setCoupons((prev) =>
      prev.filter((c) => c.id !== id)
    );
  };

  /* =========================
     PROFILE
  ========================= */

  const updateProfile = (data) => {

    setProfile((prev) => ({
      ...prev,
      ...data,
    }));
  };

  /* =========================
     ATTENDEE
  ========================= */

  const addAttendee = (attendee) => {

    setAttendees((prev) => [
      ...prev,
      {
        ...attendee,
        id: Date.now(),
        code: `EVT-${Math.floor(
          Math.random() * 10000
        )}`,
        date: new Date().toISOString(),
        status: "Registered",
        avatar: `https://ui-avatars.com/api/?name=${attendee.name}`,
      },
    ]);
  };

  const checkInAttendee = (code) => {

    let found = false;

    let alreadyCheckedIn = false;

    setAttendees((prev) =>
      prev.map((a) => {

        if (
          a.code === code ||
          a.code.toLowerCase() ===
            code.toLowerCase()
        ) {

          found = true;

          if (
            a.status ===
            "Checked In"
          ) {

            alreadyCheckedIn = true;
          }

          return {
            ...a,
            status: "Checked In",
          };
        }

        return a;
      })
    );

    return {
      found,
      alreadyCheckedIn,
    };
  };

  /* =========================
     AI FEATURES
  ========================= */

  const addToWishlist = (event) => {

    const exists = wishlist.find(
      (e) => e.id === event.id
    );

    if (exists) return;

    setWishlist((prev) => [
      ...prev,
      event,
    ]);

    // Learn interests
    if (
      event.category &&
      !userInterests.includes(
        event.category
      )
    ) {

      setUserInterests((prev) => [
        ...prev,
        event.category,
      ]);
    }
  };

  const addSearchHistory = (search) => {

    if (!search) return;

    setSearchHistory((prev) => [
      search,
      ...prev.slice(0, 9),
    ]);
  };

  /* =========================
     AI RECOMMENDATION ENGINE
  ========================= */

  const getRecommendedEvents = () => {

    const interests = [

      ...userInterests,

      ...myTickets.map(
        (ticket) => ticket.category
      ),

      ...wishlist.map(
        (event) => event.category
      ),
    ];

    return events.filter((event) =>

      interests.some((interest) =>

        event.category
          ?.toLowerCase()
          .includes(
            interest?.toLowerCase()
          )
      )
    );
  };

  /* =========================
     PROVIDER
  ========================= */

  return (

    <AppContext.Provider
      value={{

        // EVENTS
        events,
        addEvent,
        deleteEvent,

        // ATTENDEES
        attendees,
        addAttendee,
        checkInAttendee,

        // REFUNDS
        refunds,
        requestRefund,
        updateRefundStatus,

        // REVIEWS
        reviews,
        setReviews,
        addReview,

        creator,
        setCreator,
        creatorLogout,

        // MY TICKETS
        myTickets,
        addMyTicket,

        // TICKETS
        tickets,
        addTicket,
        deleteTicket,
        updateTicketSales,

        // COUPONS
        coupons,
        addCoupon,
        deleteCoupon,

        user,
        setUser,

        // PROFILE
        profile,
        updateProfile,

        // AI FEATURES
        wishlist,
        addToWishlist,

        searchHistory,
        addSearchHistory,

        userInterests,
        setUserInterests,

        getRecommendedEvents,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}