import { useState } from 'react';

function PhotoWithTag({ taggedUser }) {
  const [showTag, setShowTag] = useState(false);

  return (
    <div
      onClick={() => setShowTag(!showTag)}
      style={{
        background: '#eee',
        height: '220px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer'
      }}
    >
      Tap photo to {showTag ? 'hide' : 'show'} tag

      {showTag && (
        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '40px',
            background: 'white',
            padding: '4px 10px',
            borderRadius: '6px',
            fontWeight: 'bold',
            border: '1px solid #ccc'
          }}
        >
          @{taggedUser}
        </div>
      )}
    </div>
  );
}

export default PhotoWithTag;