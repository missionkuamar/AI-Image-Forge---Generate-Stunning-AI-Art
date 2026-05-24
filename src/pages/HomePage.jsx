import React, { useState, useEffect } from 'react';
import HeroBanner from '../components/HeroBanner';
import CategorySlider from '../components/CategorySlider';
import { heroMovie, categories } from '../data/movies';
import Loader from '../components/Loader';

const HomePage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-netflix-dark">
      <HeroBanner movie={heroMovie} />
      
      <div className="relative z-10 -mt-20 md:-mt-32 pb-12">
        {Object.entries(categories).map(([title, movies]) => (
          <CategorySlider key={title} title={title} movies={movies} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;