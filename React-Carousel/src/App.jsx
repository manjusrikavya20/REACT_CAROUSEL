
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000',
      title: 'Golden Sunrise',
      description: 'A beautiful start to a peaceful day'
    },
    {
      url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000',
      title: 'Mountain Escape',
      description: 'Find your calm in the mountains'
    },
    {
      url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1000',
      title: 'Green Paradise',
      description: 'Nature is the best therapy'
    },
    {
      url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000',
      title: 'Dreamy Landscape',
      description: 'Explore the beauty around you'
    },
    {
      url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000',
      title: 'Into the Forest',
      description: 'Take a breath and enjoy the moment'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <header className="header">
        <p className="tagline">A LITTLE MOMENT OF PEACE</p>
        <h1>Wander & Wonder <span>✿</span></h1>
        <p className="subtitle">
          Explore beautiful places, one picture at a time.
        </p>
      </header>

      <main className="carousel-container">
        <div className="carousel">
          <img
            key={currentIndex}
            src={images[currentIndex].url}
            alt={images[currentIndex].title}
            className="carousel-image"
          />

          <button className="nav-btn prev" onClick={prevSlide}>
            &#10094;
          </button>

          <button className="nav-btn next" onClick={nextSlide}>
            &#10095;
          </button>

          <div className="image-caption">
            <h2>{images[currentIndex].title}</h2>
            <p>{images[currentIndex].description}</p>
          </div>
        </div>

        <div className="carousel-footer">
          <div className="indicators">
            {images.map((_, index) => (
              <button
                key={index}
                className={`dot ${currentIndex === index ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>

          <p className="counter">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(images.length).padStart(2, '0')}
          </p>
        </div>
      </main>

      <footer>
        Made by Manjusri Kavya R <span>♡</span>
      </footer>
    </div>
  );
}

export default App;
