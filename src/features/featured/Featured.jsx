import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFeatured } from "./featured.slice";

export default function Featured() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((s) => s.featured);

  useEffect(() => {
    dispatch(fetchFeatured());
  }, [dispatch]);

  return (
    <div style={{ marginBottom: 12 }}>
      <h2>Featured Soundscapes</h2>
      {status === "loading" && <div>Loading featured...</div>}
      {status === "failed" && (
        <div style={{ color: "red" }}>Error: {error}</div>
      )}
      {status === "succeeded" && (
        <div>
          {items.map((f) => (
            <div key={f.id} className="soundscape">
              <div>
                <strong>{f.title}</strong> — {f.artist}
              </div>
              <div>Tags: {(f.moodTags || []).join(", ")}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
