# Ex05 Image Carousel
## Date: 02/12/2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM

app.jsx
```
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

```

app.css
```
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'DM Sans', sans-serif;
  background: #faf6f2;
  color: #655675;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: linear-gradient(
    135deg,
    #faf6f2,
    #f4eafa,
    #fcecf0,
    #edf5ed
  );
}

.header {
  text-align: center;
  margin-bottom: 35px;
}

.tagline {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 4px;
  color: #a18caf;
  margin-bottom: 12px;
}

.header h1 {
  font-family: 'Playfair Display', serif;
  font-size: 48px;
  color: #655675;
  margin-bottom: 12px;
}

.header h1 span {
  color: #d89caf;
}

.subtitle {
  font-size: 15px;
  color: #8c8194;
}

.carousel-container {
  width: 100%;
  max-width: 850px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 24px;
  box-shadow: 0 15px 45px rgba(101, 86, 117, 0.12);
}

.carousel {
  position: relative;
  width: 100%;
  height: 430px;
  overflow: hidden;
  border-radius: 17px;
  background: #e8dff5;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: fadeIn 0.6s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0.4;
    transform: scale(1.02);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.carousel::after {
  content: '';
  position: absolute;
  inset: 45% 0 0;
  background: linear-gradient(transparent, rgba(30, 25, 35, 0.65));
  pointer-events: none;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 43px;
  height: 43px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  color: #655675;
  font-size: 18px;
  cursor: pointer;
  z-index: 2;
  transition: 0.3s;
}

.nav-btn:hover {
  background: #e8dff5;
  transform: translateY(-50%) scale(1.1);
}

.prev {
  left: 18px;
}

.next {
  right: 18px;
}

.image-caption {
  position: absolute;
  bottom: 28px;
  left: 32px;
  color: white;
  z-index: 2;
}

.image-caption h2 {
  font-family: 'Playfair Display', serif;
  font-size: 30px;
  margin-bottom: 7px;
}

.image-caption p {
  font-size: 14px;
  color: #f7edf4;
}

.carousel-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 10px 5px;
}

.indicators {
  display: flex;
  gap: 9px;
  align-items: center;
}

.dot {
  width: 9px;
  height: 9px;
  border: none;
  border-radius: 20px;
  background: #dfd4e7;
  cursor: pointer;
  transition: 0.3s;
}

.dot.active {
  width: 28px;
  background: #b69bc9;
}

.counter {
  font-size: 13px;
  font-weight: 600;
  color: #9b8ba8;
  letter-spacing: 2px;
}

footer {
  margin-top: 30px;
  font-size: 13px;
  color: #a18caf;
}

footer span {
  color: #d89caf;
}

@media (max-width: 600px) {
  .header h1 {
    font-size: 34px;
  }

  .subtitle {
    font-size: 13px;
  }

  .carousel {
    height: 300px;
  }

  .image-caption h2 {
    font-size: 23px;
  }

  .image-caption {
    left: 20px;
    bottom: 22px;
  }
}

```

## OUTPUT

![alt text](screenshots/sunrise.png)

![alt text](screenshots/mountain.png)

## RESULT
The program for creating Image Carousel using React is executed successfully.