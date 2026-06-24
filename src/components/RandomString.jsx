import { useState, useCallback, useEffect } from "react";

function RandomString() {
  const [length, setLength] = useState(10);
  const [randomString, setRandomString] = useState("");

  const generateString = useCallback(() => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    setRandomString(result);
  }, [length]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div className="max-w-lg mx-auto bg-white shadow-lg p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">
        Random String Generator
      </h2>

      <input
        type="number"
        min="5"
        max="50"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
        className="border p-2 w-full"
      />

      <button
        onClick={generateString}
        className="bg-green-600 text-white px-4 py-2 mt-4 rounded"
      >
        Generate
      </button>

      <div className="mt-5">
        <p className="font-bold">Generated String:</p>

        <div className="bg-gray-100 p-3 mt-2 break-all">
          {randomString}
        </div>
      </div>
    </div>
  );
}

export default RandomString;