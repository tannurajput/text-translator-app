import { useState } from "react";
import axios from "axios";

function Translator() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);

  const translateText = async () => {
    if (!text.trim()) {
      alert("Please enter some text");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
        {
          from: "en",
          to: language,
          text: text,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-host": "google-translate113.p.rapidapi.com",
            "x-rapidapi-key": import.meta.env.VITE_RAPID_API_KEY,
          },
        }
      );

      console.log("API Response:", response.data);

      setTranslatedText(response.data.trans);
    } catch (error) {
      console.error("Translation Error:", error);

      if (error.response) {
        console.log(error.response.data);
      }

      setTranslatedText("Translation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-6 mt-10">
      <h2 className="text-2xl font-bold text-center mb-5">
        Text Translator
      </h2>

      <textarea
        rows="5"
        placeholder="Enter English Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full border rounded-lg p-3 mb-4"
      />

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="w-full border rounded-lg p-2 mb-4"
      >
        <option value="hi">Hindi</option>
        <option value="fr">French</option>
        <option value="es">Spanish</option>
        <option value="de">German</option>
        <option value="it">Italian</option>
        <option value="ja">Japanese</option>
      </select>

      <button
        onClick={translateText}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        {loading ? "Translating..." : "Translate"}
      </button>

      <div className="mt-6">
        <h3 className="font-bold text-lg mb-2">
          Translated Text:
        </h3>

        <div className="border rounded-lg p-3 min-h-[80px] bg-gray-50">
          {translatedText}
        </div>
      </div>
    </div>
  );
}

export default Translator;