import React, { useState } from 'react';

function ImageSlider({ images }) {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    if (index < images.length - 1) {
      setIndex(index + 1);
    }
  };

  const prevSlide = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '300px' }}>

      <img
        src={images[index]}
        alt="post"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {index > 0 && (
        <button onClick={prevSlide} style={arrowLeft}>‹</button>
      )}

      {index < images.length - 1 && (
        <button onClick={nextSlide} style={arrowRight}>›</button>
      )}

      {/* Dots */}
      <div style={dotsContainer}>
        {images.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            style={{
              ...dotStyle,
              background: index === i ? '#0095f6' : '#fff',
              opacity: index === i ? 1 : 0.5
            }}
          />
        ))}
      </div>

    </div>
  );
}

const arrowLeft = {
  position: 'absolute',
  top: '50%',
  left: '10px',
  transform: 'translateY(-50%)',
  background: 'rgba(0,0,0,0.4)',
  color: '#fff',
  border: 'none',
  borderRadius: '50%',
  width: '30px',
  height: '30px',
  cursor: 'pointer'
};

const arrowRight = {
  position: 'absolute',
  top: '50%',
  right: '10px',
  transform: 'translateY(-50%)',
  background: 'rgba(0,0,0,0.4)',
  color: '#fff',
  border: 'none',
  borderRadius: '50%',
  width: '30px',
  height: '30px',
  cursor: 'pointer'
};

const dotsContainer = {
  position: 'absolute',
  bottom: '10px',
  width: '100%',
  display: 'flex',
  justifyContent: 'center'
};

const dotStyle = {
  height: '6px',
  width: '6px',
  borderRadius: '50%',
  margin: '0 4px',
  cursor: 'pointer'
};

export default ImageSlider;