"use client";
import { useState, useEffect } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const res = await fetch(
        "https://restcountries.com/v3.1/independent?status=true"
      );
      const response = await res.json();
      setData(response);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  if (data.length < 1) {
    return <div>Loading ...</div>;
  }

  return (
    <div>
      <div className={styles.header}>
        <h1>All Countries</h1>
        <input placeholder="Working on this!" />
      </div>
      <div className={styles.countryGrid}>
        {data.map((country) => (
          <div key={country.cca3} className={styles.countrycard}>
            <img src={country.flags.png} alt={country.flags.alt} />
            <p className={styles.countryName}>{country.name.common}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
