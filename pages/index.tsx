import { useState } from "react";

export default function Home() {
  const [avatarUrl, setAvatarUrl] = useState("");
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const [metadataUri, setMetadataUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setPreviewImageUrl(null);
    setMetadataUri(null);

    try {
      const res = await fetch("/api/generate-avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatarUrl })
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Request failed");
      }

      const data = await res.json();
      setPreviewImageUrl(data.previewImageUrl);
      setMetadataUri(data.metadataUri);
    } catch (e: any) {
      setError(e.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
        padding: "1rem",
        background: "#020617",
        color: "white"
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
        Pengu Avatar NFT (v0)
      </h1>

      <p style={{ maxWidth: 480, textAlign: "center", opacity: 0.8 }}>
        Farcaster avatarını gir, şimdilik test olarak dummy bir Pengu preview
        al. Sonra buraya AI + IPFS + Base mint ekleyeceğiz.
      </p>

      <input
        type="text"
        placeholder="Farcaster avatar URL yapıştır"
        value={avatarUrl}
        onChange={(e) => setAvatarUrl(e.target.value)}
        style={{
          marginTop: "1.5rem",
          width: "100%",
          maxWidth: 400,
          padding: "0.6rem 0.8rem",
          borderRadius: 8,
          border: "1px solid #38bdf8",
          background: "#020617",
          color: "white"
        }}
      />

      <button
        onClick={handleGenerate}
        disabled={loading || !avatarUrl}
        style={{
          marginTop: "1rem",
          padding: "0.6rem 1.2rem",
          borderRadius: 999,
          border: "none",
          background: loading || !avatarUrl ? "#475569" : "#0ea5e9",
          color: "white",
          cursor: loading || !avatarUrl ? "not-allowed" : "pointer",
          fontWeight: 600
        }}
      >
        {loading ? "Generating..." : "Generate Pengu Preview (dummy)"}
      </button>

      {error && (
        <p style={{ marginTop: "1rem", color: "#f97373" }}>Hata: {error}</p>
      )}

      {previewImageUrl && (
        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <h2>Preview</h2>
          <img
            src={previewImageUrl}
            alt="Pengu Avatar Preview"
            style={{
              marginTop: "0.5rem",
              width: 256,
              height: 256,
              objectFit: "cover",
              borderRadius: 24,
              border: "2px solid #38bdf8"
            }}
          />
          {metadataUri && (
            <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
              Metadata URI: <code>{metadataUri}</code>
            </p>
          )}
        </div>
      )}
    </main>
  );
}
