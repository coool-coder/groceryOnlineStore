import { useState } from "react";
import { StarIcon, ThumbsUpIcon } from "lucide-react";
import { getDummyReviews } from "../assets/assets";
import type { Product, ProductReview } from "../types";

const levels = [5, 4, 3, 2, 1];
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon
          key={star}
          className={`size-4 ${star <= Math.round(rating) ? "fill-app-warning text-app-warning" : "text-app-border"}`}
        />
      ))}
    </div>
  );
}

function ReviewRow({ review }: { review: ProductReview }) {
  const [helpful, setHelpful] = useState(false);
  const initials = review.name.split(" ").map((part) => part[0]).join("");

  return (
    <li className="flex gap-3 sm:gap-4">
      <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-stone-200 text-sm font-semibold">
        {initials}
      </span>
      <div>
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <span className="font-semibold">{review.name}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={review.date} className="text-sm text-app-text-light">
            {dateFormat.format(new Date(review.date))}
          </time>
        </div>
        <Stars rating={review.rating} />
        <p className="mt-2 text-zinc-700">{review.comment}</p>
        <button
          type="button"
          aria-pressed={helpful}
          onClick={() => setHelpful((value) => !value)}
          className="mt-1 flex items-center gap-1.5 py-1.5 text-sm text-app-text-light hover:text-app-green aria-pressed:font-semibold aria-pressed:text-app-green"
        >
          <ThumbsUpIcon className="size-4" />
          Helpful ({review.helpful + Number(helpful)})
        </button>
      </div>
    </li>
  );
}

export default function ProductReviews({ product }: { product: Product }) {
  const { rating, reviewCount } = product;
  const reviews = getDummyReviews(product._id);
  // The sample catalog only supplies averages and totals. Approximate the
  // histogram using the two adjacent star levels around the average.
  const lower = Math.floor(rating);
  const upperCount = Math.round((rating - lower) * reviewCount);
  const largest = Math.max(1, upperCount, reviewCount - upperCount);

  return (
    <section className="mt-12" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="mb-6 text-2xl font-semibold">Customer Reviews</h2>
      <div className="rounded-2xl bg-white/70 p-5 sm:p-8">
        <div className="grid items-center gap-3 border-b border-app-border pb-8 md:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col items-center gap-2">
            <strong className="text-4xl">{rating.toFixed(1)}</strong>
            <Stars rating={rating} />
            <span className="text-sm text-zinc-600">{reviewCount} reviews</span>
          </div>
          <div className="flex-1 space-y-2 text-sm text-zinc-600">
            {levels.map((level) => {
              const count = level === lower ? reviewCount - upperCount : level === lower + 1 ? upperCount : 0;
              return (
                <div key={level} className="flex items-center gap-3">
                  <span>{level} ★</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-app-border">
                    <div className="h-full rounded-full bg-app-warning" style={{ width: `${100 * count / largest}%` }} />
                  </div>
                  <span className="w-8 text-right tabular-nums">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
        <ul className="space-y-6 pt-8">
          {reviews.map((review) => <ReviewRow key={review.date} review={review} />)}
        </ul>
      </div>
    </section>
  );
}
