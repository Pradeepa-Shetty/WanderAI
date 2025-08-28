import { SelectBudgetOptions } from "@/constants/options";
import React, { useEffect, useState } from "react";
import AutocompleteInput from "@/components/ui/custom/AutocompleteInput";
import { SelectTravelesList } from "@/constants/options";
import { GoogleLogin } from "@react-oauth/google";

const AI_PROMPT = `Generate Travel Plan for Location : {location}, for {noofdays} Days for {mate} with a {budget} budget, give me Hotels options list with HotelName, Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and  suggest itinerary with placeName, Place Details, Place Image Url, Geo Coordinates, ticket Pricing, Time travel each of the location for {noofdays} days with each day plan with best time to visit in JSON format.`;

function CreateTrip() {
  // ❌ Removed 'place' state. We will directly update formData.location.
  // const [place, setPlace] = useState();

  // ✅ Initialize with empty strings for predictable validation
  const [formData, setFormData] = useState({
    location: "",
    noofdays: "", // Keep as string for initial empty state, convert to Number on change
    budget: "",
    mate: "",
  });

  const [aiResponse, setAiResponse] = useState("");

  // Google Authentication state
  const [user, setUser] = useState(() => {
    // Try to load user from localStorage
    const saved = localStorage.getItem("googleUser");
    return saved ? JSON.parse(saved) : null;
  });

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    console.log("🔍 FormData updated:", formData);
  }, [formData]);

  const handleLoginSuccess = (credentialResponse) => {
    localStorage.setItem("googleUser", JSON.stringify(credentialResponse));
    setUser(credentialResponse);
    console.log("Login successful:", credentialResponse);
  };

  const handleLoginError = () => {
    alert("Login Failed");
  };

  const handleLogout = () => {
    localStorage.removeItem("googleUser");
    setUser(null);
    console.log("Logged out");
  };

  const onGenerateTrip = () => {
    // Check if user is authenticated
    if (!user) {
      alert("Please sign in with Google to plan your trip.");
      return;
    }

    const requiredFields = ["location", "noofdays", "budget", "mate"];

    const isFormValid = requiredFields.every((field) => {
      const val = formData[field];
      if (field === "noofdays") {
        return typeof val === "number" && val > 0 && val <= 5;
      }
      return typeof val === "string" && val.trim() !== "";
    });

    console.log("🚀 Submitted Form Data:", formData);

    if (!isFormValid) {
      alert("Please fill all the fields.");
      return;
    }

    console.log("✅ Trip is ready to generate!", formData);
    const FINAL_PROMPT = AI_PROMPT.replace("{location}", formData?.location)
      .replace("{noofdays}", formData.noofdays)
      .replace("{budget}", formData.budget)
      .replace("{mate}", formData.mate);
    console.log(FINAL_PROMPT);

    // Use Gemini API key from environment variable
    const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
    const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-1.0-pro-vision-latest:generateContent?key=${GEMINI_API_KEY}`;

    fetch(GEMINI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: FINAL_PROMPT }] }],
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const aiText =
          data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
        setAiResponse(aiText);
        console.log("Gemini AI Response:", aiText);
      })
      .catch((err) => {
        setAiResponse("Error: " + err.message);
        console.error("Gemini API Error:", err);
      });
  };

  return (
    <div className="sm:px-10 md:px-36 lg:px-56 xl:px-72 px-5 mt-10">
      {/* Header */}
      <h2 className="font-bold text-3xl">Customize Your Travel 🛬</h2>
      <p className="mt-3 text-gray-500 text-xl">
        Just provide some basic information about your trip, then let AI take
        care of it
      </p>

      {/* Authentication Section */}
      <div className="mt-8 p-4 border rounded-lg bg-gray-50">
        {!user ? (
          <div className="text-center">
            <h3 className="font-semibold mb-3">Sign in to Plan Your Trip</h3>
            <GoogleLogin
              onSuccess={handleLoginSuccess}
              onError={handleLoginError}
              theme="outline"
              size="large"
              text="signin_with"
              shape="rectangular"
            />
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Welcome!</h3>
              <p className="text-sm text-gray-600">
                You're signed in and ready to plan your trip.
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>

      <div className="mt-20 flex flex-col gap-10">
        {/* Destination */}
        <div>
          <h2 className="font-medium my-3 text-xl">
            Where do you want to go? (Destination)
          </h2>
          <AutocompleteInput
            // ✅ Bind value directly to formData.location for consistency
            value={formData.location}
            onSelect={(place) => {
              console.log("\ud83d\udccd Selected Place:", place);

              let locationText = "";
              // Updated logic to extract location text from more possible fields
              if (place && typeof place === "object") {
                if (place.description) {
                  locationText = place.description;
                } else if (place.formatted_address) {
                  locationText = place.formatted_address;
                } else if (place.name) {
                  locationText = place.name;
                } else if (place.label) {
                  locationText = place.label;
                } else if (place.value?.description) {
                  locationText = place.value.description;
                }
              } else if (typeof place === "string") {
                locationText = place;
              }

              handleInputChange("location", locationText);
            }}
          />
        </div>

        {/* Days */}
        <div>
          <h2 className="font-medium my-3 text-xl">
            How many days are you planning?
          </h2>
          <input
            placeholder="Ex. 3"
            type="number"
            min={1}
            max={5}
            className="border rounded px-3 py-2 w-full"
            // ✅ Bind value to formData.noofdays
            value={formData.noofdays}
            onChange={(e) => {
              // Get the raw string value from the input
              const rawValue = e.target.value;
              if (rawValue === "") {
                // If input is cleared, set to empty string in state
                handleInputChange("noofdays", "");
              } else {
                // Otherwise, convert to number and set
                handleInputChange("noofdays", Number(rawValue));
              }
            }}
          />
        </div>

        {/* Budget */}
        <div>
          <h2 className="font-medium my-3 text-xl">How much is your budget?</h2>
          <div className="grid grid-cols-5 gap-5 mt-5">
            {SelectBudgetOptions.map((item, index) => (
              <div
                key={index}
                onClick={() => handleInputChange("budget", item.title)}
                className={`p-4 border rounded-lg hover:shadow cursor-pointer
                  ${formData?.budget === item.title && "shadow-lg border-black"}
                `}
              >
                <h2 className="text-4xl">{item.icon}</h2>
                <h2 className="font-bold text-lg">{item.title}</h2>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Travel Mate */}
        <div>
          <h2 className="font-medium my-3 text-xl">
            Who you want to join with you for the Adventure?
          </h2>
          <div className="grid grid-cols-5 gap-5 mt-5">
            {SelectTravelesList.map((item, index) => (
              <div
                key={index}
                onClick={() => handleInputChange("mate", item.people)}
                className={`p-4 border rounded-lg hover:shadow cursor-pointer
                  ${formData?.mate === item.people && "shadow-lg border-black"}
                `}
              >
                <h2 className="text-4xl">{item.icon}</h2>
                <h2 className="font-bold text-lg">{item.title}</h2>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Plan Button */}
      <div className="fixed bottom-0.5 right-6 bg-black text-white px-6 py-3 rounded-lg shadow-lg hover:bg-gray-800 transition-colors">
        <button onClick={onGenerateTrip}>Plan My Trip</button>
      </div>
      {/* Gemini AI Response */}
      {aiResponse && (
        <div className="mt-10 p-4 border rounded bg-gray-50 whitespace-pre-wrap">
          <h3 className="font-bold mb-2">AI Generated Travel Plan:</h3>
          <div>{aiResponse}</div>
        </div>
      )}
    </div>
  );
}

export default CreateTrip;
