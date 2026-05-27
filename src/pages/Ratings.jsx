import React from "react";
import { useApp } from "../context/AppContext";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";

import { Star, StarHalf } from "lucide-react";

/* =========================
   STAR COMPONENT
========================= */

function RatingStars({ rating }) {

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  return (
    <div className="flex items-center text-yellow-500">

      {[...Array(5)].map((_, i) => {

        // FULL STAR
        if (i < fullStars) {
          return (
            <Star
              key={i}
              className="w-4 h-4 fill-current"
            />
          );
        }

        // HALF STAR
        if (i === fullStars && hasHalfStar) {
          return (
            <StarHalf
              key={i}
              className="w-4 h-4 fill-current"
            />
          );
        }

        // EMPTY STAR
        return (
          <Star
            key={i}
            className="w-4 h-4 text-slate-300 dark:text-slate-600"
          />
        );

      })}

    </div>
  );
}

/* =========================
   MAIN COMPONENT
========================= */

export function Ratings() {

  // ✅ GET REVIEWS FROM CONTEXT
  const { reviews } = useApp();

  // ✅ CALCULATE AVERAGE
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : 0;

  return (

    <div className="space-y-6 max-w-5xl mx-auto">

      {/* PAGE HEADER */}
      <div>

        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Reviews & Ratings
        </h1>

        <p className="text-slate-500 dark:text-slate-400 mt-2">
          See what attendees are saying about your events.
        </p>

      </div>

      {/* STATS SECTION */}
      <div className="grid gap-6 md:grid-cols-3">

        {/* AVERAGE CARD */}
        <Card className="md:col-span-1 bg-indigo-600 text-white border-indigo-500">

          <CardHeader>
            <CardTitle className="text-indigo-100">
              Average Rating
            </CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col items-center justify-center py-6">

            <span className="text-6xl font-bold mb-2">
              {averageRating}
            </span>

            <RatingStars rating={Number(averageRating)} />

            <span className="text-sm text-indigo-200 mt-2">
              Based on {reviews.length} reviews
            </span>

          </CardContent>

        </Card>

        {/* RECENT FEEDBACK */}
        <Card className="md:col-span-2">

          <CardHeader>
            <CardTitle>
              Recent Feedback
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">

            {reviews.length === 0 ? (

              <p className="text-slate-500">
                No reviews available yet.
              </p>

            ) : (

              reviews.map((review) => (

                <div
                  key={review.id}
                  className="border-b border-border last:border-0 pb-6 last:pb-0"
                >

                  <div className="flex justify-between items-start mb-2">

                    {/* LEFT SIDE */}
                    <div>

                      <h4 className="font-semibold text-foreground">
                        {review.name}
                      </h4>

                      <p className="text-xs text-slate-500">
                        {review.event || "EventSphere Event"}
                      </p>

                      <p className="text-xs text-indigo-500 mt-1">
                        {review.role}
                      </p>

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="flex flex-col items-end">

                      <RatingStars rating={review.rating} />

                      <span className="text-xs text-slate-400 mt-1">
                        {review.date}
                      </span>

                    </div>

                  </div>

                  {/* COMMENT */}
                  <p className="text-sm text-slate-700 dark:text-slate-300 mt-2">
                    "{review.comment}"
                  </p>

                </div>

              ))

            )}

          </CardContent>

        </Card>

      </div>

    </div>
  );
}