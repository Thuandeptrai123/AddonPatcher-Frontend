import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const API_URL = "https://addonpatcher.onrender.com";

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/api/addon/patch`, {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");

      // keep original name
      const newName = file.name.replace(/(\.mcaddon|\.mcpack|\.zip)/, "_patched$1");

      a.href = url;
      a.download = newName;
      a.click();

      setMessage("✅ Patch successful!");
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed.");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h1>MC Addon Patcher</h1>

      <input
        type="file"
        accept=".mcaddon,.mcpack,.zip"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload} disabled={loading} style={styles.button}>
        {loading ? "Processing..." : "Upload & Patch"}
      </button>

      <p>{message}</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px"
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "16px"
  }
};

export default App;