import { useState } from "react";
import type { Progress } from "@/lib/games/model";
import { formatRating, ratings, reviewLimit } from "@/lib/games/rating";

export function RatingEditor({
  p,
  save,
}: {
  p: Progress;
  save: (delta: Progress) => Promise<boolean>;
}) {
  const [draft, setDraft] = useState<Progress>({});
  const [saving, setSaving] = useState(false);
  const rating = draft.rating ?? p.rating ?? "";
  const review = String(draft.review ?? p.review ?? "");
  const delta: Progress = {};
  if (rating !== (p.rating ?? "")) delta.rating = rating;
  if (review.trim() !== (p.review ?? "")) delta.review = review.trim();
  const changed = Object.keys(delta).length > 0;

  return (
    <form
      className="panel rating-editor"
      aria-labelledby="rating-heading"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!changed || saving) return;
        setSaving(true);
        if (await save(delta)) setDraft({});
        setSaving(false);
      }}
    >
      <div>
        <h2 id="rating-heading">Personal Rating &amp; Public Verdict</h2>
        <p id="rating-help">
          Your score and verdict appear publicly on the Visitor Showcase. Notes
          and next steps stay private.
        </p>
      </div>
      <div>
        <label htmlFor="rating">Atelier Score</label>
        <div className="rating-choice">
          <select
            id="rating"
            aria-describedby="rating-help"
            disabled={saving}
            value={rating}
            onChange={(event) => {
              const value = event.target.value;
              setDraft({ ...draft, rating: value ? Number(value) : "" });
            }}
          >
            <option value="">Unrated</option>
            {ratings.map((value) => (
              <option key={value} value={value}>
                {formatRating(value)} / 10
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn-sm"
            disabled={!rating || saving}
            aria-label="Clear rating"
            onClick={() => setDraft({ ...draft, rating: "" })}
          >
            Clear
          </button>
        </div>
      </div>
      <div>
        <div className="verdict-label">
          <label htmlFor="verdict">Public Verdict</label>
          <span className="mono" id="verdict-count" aria-live="polite">
            {review.length} / {reviewLimit}
          </span>
        </div>
        <textarea
          id="verdict"
          aria-describedby="rating-help verdict-count"
          rows={2}
          maxLength={reviewLimit}
          value={review}
          disabled={saving}
          onChange={(event) =>
            setDraft({ ...draft, review: event.target.value })
          }
        />
      </div>
      <button
        type="submit"
        className="btn-sm btn-accent"
        disabled={!changed || saving}
      >
        Save rating &amp; verdict
      </button>
    </form>
  );
}
