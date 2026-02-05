import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addSoundscape } from "./soundscapes.slice";

export default function SoundscapeAdd() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [moodTags, setMoodTags] = useState("");
  const [bpmLow, setBpmLow] = useState(60);
  const [bpmHigh, setBpmHigh] = useState(80);
  const dispatch = useDispatch();

  const submit = (e) => {
    e.preventDefault();
    if (!title || !artist) return;
    const tags = moodTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    dispatch(addSoundscape({ title, artist, moodTags: tags, bpmLow, bpmHigh }));
    setTitle("");
    setArtist("");
    setMoodTags("");
  };

  return (
    <form onSubmit={submit} style={{ marginTop: 12 }}>
      <h3>Add Soundscape</h3>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Artist"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
      />
      <input
        placeholder="mood tags (comma)"
        value={moodTags}
        onChange={(e) => setMoodTags(e.target.value)}
      />
      <input
        placeholder="bpm low"
        type="number"
        value={bpmLow}
        onChange={(e) => setBpmLow(e.target.value)}
      />
      <input
        placeholder="bpm high"
        type="number"
        value={bpmHigh}
        onChange={(e) => setBpmHigh(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
