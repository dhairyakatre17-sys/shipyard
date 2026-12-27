"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

function ReviewsPlaceholder() {
  return <div className="reviews-placeholder" role="status" aria-busy="true"><span className="eyebrow">FIELD NOTES</span><h2>Customer reviews</h2><p>Loading reviews...</p></div>;
}

const Reviews = dynamic(() => import("./Reviews"), {
  ssr: false,
  loading: ReviewsPlaceholder,
});

export function ReviewsLoader({ productId }: { productId: string }) {
  const section = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setNear(true));
      return () => window.cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <section className="reviews-section" ref={section} aria-label="Product reviews">
    {near ? <Reviews productId={productId} /> : <ReviewsPlaceholder />}
  </section>;
}
