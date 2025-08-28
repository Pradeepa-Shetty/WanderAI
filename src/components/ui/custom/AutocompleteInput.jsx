import React, { useEffect, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";

const AutocompleteInput = ({ value, onSelect }) => {
  const inputRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loader = new Loader({
      apiKey: import.meta.env.VITE_GOOGLE_PLACE_API_KEY,
      version: "weekly",
      libraries: ["places"],
    });

    loader.load().then(() => {
      setLoaded(true);

      const autocomplete = new window.google.maps.places.Autocomplete(
        inputRef.current,
        {
          types: ["(cities)"],
        }
      );

      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        onSelect(place);
      });
    });
  }, []);

  return (
    <input
      ref={inputRef}
      placeholder="Search a city"
      className="border rounded px-3 py-2 w-full"
      defaultValue={
        typeof value === "string" ? value : value?.description || ""
      }
    />
  );
};

export default AutocompleteInput;
