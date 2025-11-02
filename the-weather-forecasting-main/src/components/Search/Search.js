import React, { useState, useEffect } from "react";
import { AsyncPaginate } from "react-select-async-paginate";
import { fetchCities } from "../../api/OpenWeatherService";

const Search = ({ onSearchChange, darkMode }) => {
  const [searchValue, setSearchValue] = useState(null);
  const [defaultOptions, setDefaultOptions] = useState([]);

  // Load popular cities on component mount
  useEffect(() => {
    const loadPopularCities = async () => {
      try {
        const citiesList = await fetchCities("");
        if (citiesList && citiesList.data && Array.isArray(citiesList.data)) {
          const options = citiesList.data
            .filter((city) => city.latitude && city.longitude && city.name)
            .map((city) => {
              const countryCode =
                city.countryCode || city.country || city.code || "";
              return {
                value: `${city.latitude} ${city.longitude}`,
                label: `${city.name}${countryCode ? `, ${countryCode}` : ""}`,
              };
            });
          setDefaultOptions(options);
        }
      } catch (error) {
        console.error("Error loading popular cities:", error);
      }
    };
    loadPopularCities();
  }, []);

  const loadOptions = async (inputValue) => {
    try {
      // Pass empty string to fetch popular cities when no input
      const searchInput =
        inputValue && inputValue.trim() !== "" ? inputValue : "";
      console.log("Loading options for:", searchInput || "popular cities");

      const citiesList = await fetchCities(searchInput);
      console.log("Cities list received:", citiesList);

      // Handle null or invalid responses
      if (!citiesList) {
        console.log("No cities list returned");
        return {
          options: [],
        };
      }

      // Check if data exists and is an array
      if (!citiesList.data || !Array.isArray(citiesList.data)) {
        console.log("Cities data is not an array:", citiesList);
        return {
          options: [],
        };
      }

      // Map cities to options format
      const options = citiesList.data
        .filter((city) => city.latitude && city.longitude && city.name)
        .map((city) => {
          // Handle different possible country code field names
          const countryCode =
            city.countryCode || city.country || city.code || "";
          return {
            value: `${city.latitude} ${city.longitude}`,
            label: `${city.name}${countryCode ? `, ${countryCode}` : ""}`,
          };
        });

      console.log("Mapped options:", options);
      return {
        options,
      };
    } catch (error) {
      console.error("Error loading city options:", error);
      return {
        options: [],
      };
    }
  };

  const onChangeHandler = (enteredData) => {
    setSearchValue(enteredData);
    onSearchChange(enteredData);
  };

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: darkMode
        ? "rgba(255, 255, 255, 0.1)"
        : "rgba(255, 255, 255, 0.9)",
      border: darkMode
        ? "1px solid rgba(255, 255, 255, 0.3)"
        : "1px solid rgba(0, 0, 0, 0.2)",
      color: darkMode ? "#fff" : "#333",
    }),
    input: (provided) => ({
      ...provided,
      color: darkMode ? "#fff" : "#333",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: darkMode ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 0, 0, 0.6)",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: darkMode ? "#fff" : "#333",
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: darkMode
        ? "rgba(18, 18, 18, 0.95)"
        : "rgba(255, 255, 255, 0.95)",
      boxShadow: darkMode
        ? "0 4px 6px rgba(0, 0, 0, 0.3)"
        : "0 4px 6px rgba(0, 0, 0, 0.1)",
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected
        ? darkMode
          ? "rgba(255, 255, 255, 0.2)"
          : "rgba(0, 0, 0, 0.1)"
        : state.isFocused
        ? darkMode
          ? "rgba(255, 255, 255, 0.1)"
          : "rgba(0, 0, 0, 0.05)"
        : "transparent",
      color: darkMode ? "#fff" : "#333",
      cursor: "pointer",
    }),
  };

  return (
    <AsyncPaginate
      placeholder="Search for cities"
      debounceTimeout={600}
      value={searchValue}
      onChange={onChangeHandler}
      loadOptions={loadOptions}
      defaultOptions={defaultOptions}
      styles={customStyles}
      additional={{
        page: 1,
      }}
    />
  );
};

export default Search;
