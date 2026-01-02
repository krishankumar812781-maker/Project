import React, { createContext, useState, useEffect, useContext } from "react";
import api from '../api'; 

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]); // ⚡ Added for Theater Management
  const [loading, setLoading] = useState(true);

  // 1. Fetch Movies from local Database
  const fetchMovies = async () => {
    try {
      const response = await api.get("/movies/getallmovies");
      setMovies(response.data); 
    } catch (error) {
      console.error("❌ Error fetching movies:", error);
    }
  };

  // 2. Fetch Theaters from local Database
  const fetchTheaters = async () => {
    try {
      const response = await api.get("/theaters");
      setTheaters(response.data);
    } catch (error) {
      console.error("❌ Error fetching theaters:", error);
    }
  };

  // Initial Load
  useEffect(() => {
    const loadInitialData = async () => {
      setLoading(true);
      await Promise.all([fetchMovies(), fetchTheaters()]);
      setLoading(false);
    };
    loadInitialData();
  }, []);

  return (
    <DataContext.Provider value={{ 
        movies, 
        theaters, 
        loading, 
        refreshMovies: fetchMovies, 
        refreshTheaters: fetchTheaters 
    }}>
      {children}
    </DataContext.Provider>
  );
};

// ⚡ Custom Hook: This makes using data in components very easy
export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error("useData must be used within a DataProvider");
    }
    return context;
};