import React from 'react';

const MovieList = ({ movies }) => {
  return (
    <div style={{ 
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      overflow: 'hidden'
    }}>
      <table style={{ 
        width: '100%', 
        borderCollapse: 'collapse',
        backgroundColor: '#ffffff'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#f9f9f9' }}>
            <th style={{
              textAlign: 'left',
              padding: '16px',
              fontWeight: '600',
              fontSize: '14px',
              color: '#000000',
              borderBottom: '1px solid #e0e0e0'
            }}>
              Title
            </th>
            <th style={{
              textAlign: 'left',
              padding: '16px',
              fontWeight: '600',
              fontSize: '14px',
              color: '#000000',
              borderBottom: '1px solid #e0e0e0'
            }}>
              Genre
            </th>
            <th style={{
              textAlign: 'left',
              padding: '16px',
              fontWeight: '600',
              fontSize: '14px',
              color: '#000000',
              borderBottom: '1px solid #e0e0e0'
            }}>
              Year
            </th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie, index) => (
            <tr 
              key={index}
              style={{
                borderBottom: index !== movies.length - 1 ? '1px solid #e0e0e0' : 'none',
                transition: 'background-color 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f9f9f9';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
              }}
            >
              <td style={{
                padding: '16px',
                fontSize: '14px',
                color: '#000000'
              }}>
                {movie.title}
              </td>
              <td style={{
                padding: '16px',
                fontSize: '14px',
                color: '#000000'
              }}>
                {movie.genre}
              </td>
              <td style={{
                padding: '16px',
                fontSize: '14px',
                color: '#000000'
              }}>
                {movie.year}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MovieList;