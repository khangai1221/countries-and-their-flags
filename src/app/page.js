"use client";
import { useState, useEffect } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/independent?status=true"
        );
        const response = await res.json();
        setData(response);
      } catch (error) {
        console.log("error", error);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  if (loading) {
    return <div>Loading ...</div>;
  }

  return (
    <div>
      <div className={styles.header}>
        <h1>All Countries</h1>
        <input placeholder="Search (coming soon!)" />
      </div>

      <div className={styles.countryGrid}>
        {data.map((country) => (
          <div key={country.cca3} className={styles.countrycard}>
            <img
              src={country.flags?.png}
              alt={country.flags?.alt || country.name.common}
            />
            <p className={styles.countryName}>{country.name.common}</p>
            <p>Capital: {country.capital?.[0] || "N/A"}</p>
            <p>Population: {country.population.toLocaleString()}</p>
            <p>Area: {country.area.toLocaleString()} km²</p>
          </div>
        ))}
      </div>
    </div>
  );
}
