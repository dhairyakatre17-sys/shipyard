"use client";

import { useMemo, useState } from "react";
import { getReviews } from "./review-data";
import { RatingChart } from "./RatingChart";

export default function Reviews({ productId }: { productId: string }) {
  const reviews = useMemo(() => getReviews(productId), [productId]);
  const [rating, setRating] = useState("all");
  const [sort, setSort] = useState("recent");
  const [visible, setVisible] = useState(4);
  const average = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
  const filtered = reviews.filter((review) => rating === "all" || review.rating === Number(rating))
    .sort((a, b) => sort === "highest" ? b.rating - a.rating : sort === "lowest" ? a.rating - b.rating : b.date.localeCompare(a.date));

  return <div className="reviews-content">
    <span className="eyebrow">FIELD NOTES</span>
    <h2>Customer reviews</h2>
    <div className="reviews-summary">
      <div className="review-average"><strong>{average.toFixed(1)}</strong><span>out of 5</span><small>{reviews.length} reviews</small></div>
      <RatingChart reviews={reviews} />
    </div>
    <div className="review-controls">
      <span>{filtered.length} reviews</span>
      <label>Rating <select value={rating} onChange={(event) => { setRating(event.target.value); setVisible(4); }}>
        <option value="all">All ratings</option>{[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} stars</option>)}
      </select></label>
      <label>Sort <select value={sort} onChange={(event) => { setSort(event.target.value); setVisible(4); }}>
        <option value="recent">Most recent</option><option value="highest">Highest rated</option><option value="lowest">Lowest rated</option>
      </select></label>
    </div>
    {filtered.length === 0 && <p>No reviews match this rating.</p>}
    <div className="review-list">{filtered.slice(0, visible).map((review) => <article className="review" key={review.id}>
      <div className="review-meta"><span aria-label={review.rating + " out of 5 stars"}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span><time dateTime={review.date}>{review.date}</time></div>
      <h3>{review.title}</h3><p>{review.text}</p><small>{review.author}</small>
    </article>)}</div>
    {visible < filtered.length && <button className="more-reviews" type="button" onClick={() => setVisible(visible + 4)}>Load more reviews</button>}
  </div>;
}
