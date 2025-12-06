import React from 'react';

const GenreFilter = ({ genres }) => {
  const handleClick = (item) => {
    console.log("Filtering by", item);
  };

  return (
    <div style={{
      backgroundColor: '#f5f5f5',
      padding: '24px',
      borderRadius: '8px',
      marginBottom: '30px'
    }}>
      <h2 style={{ 
        fontSize: '18px', 
        fontWeight: '600', 
        marginBottom: '16px',
        color: '#000000'
      }}>
        Filter by Genre
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {genres.map((item, index) => (
          <button
            key={index}
            onClick={() => {
              handleClick(item);
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#e8e8e8',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '400',
              color: '#000000',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#d0d0d0';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#e8e8e8';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GenreFilter;