import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [sharedName, setSharedName] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nameFromUrl = params.get("name");
    if (nameFromUrl) {
      setSharedName(nameFromUrl);
    }
  }, []);

  const generateLink = () => {
    return `${window.location.origin}?name=${encodeURIComponent(name)}`;
  };

  const shareText = `🌸 Happy Holi from ${name}! 🎉`;

  const shareLink = generateLink();

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>🌸 Happy Holi 🌸</h1>

      {sharedName && (
        <h2 style={{ color: "purple" }}>
          🎉 {sharedName} wishes you a Happy Holi!
        </h2>
      )}

      <p>Fill colors of happiness and joy!</p>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "10px", marginTop: "20px" }}
      />

      {name && (
        <div style={{ marginTop: "30px" }}>
          <h3>Share with friends</h3>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              shareText + " " + shareLink,
            )}`}
            target="_blank"
          >
            WhatsApp
          </a>

          <br />

          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
              shareLink,
            )}`}
            target="_blank"
          >
            Facebook
          </a>

          <br />

          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
              shareText,
            )}&url=${encodeURIComponent(shareLink)}`}
            target="_blank"
          >
            Twitter / X
          </a>

          <br />

          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(
              shareLink,
            )}&text=${encodeURIComponent(shareText)}`}
            target="_blank"
          >
            Telegram
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
