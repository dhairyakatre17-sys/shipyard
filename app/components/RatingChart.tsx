"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Review } from "./review-data";

export function RatingChart({ reviews }: { reviews: Review[] }) {
  const distribution = [5, 4, 3, 2, 1].map((rating) => ({
    label: rating + " star",
    count: reviews.filter((review) => review.rating === rating).length,
  }));

  return <div className="rating-chart" role="img" aria-label={distribution.map((row) => row.label + ": " + row.count).join(", ")}>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={distribution} layout="vertical" margin={{ top: 4, right: 12, bottom: 4, left: 0 }} accessibilityLayer>
        <XAxis type="number" hide domain={[0, Math.max(1, reviews.length)]} />
        <YAxis type="category" dataKey="label" width={52} tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#50645e" }} />
        <Tooltip />
        <Bar dataKey="count" name="Reviews" fill="#40766b" radius={[0, 4, 4, 0]} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  </div>;
}
