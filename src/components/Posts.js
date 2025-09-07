import React, { useState, useEffect, useCallback } from 'react';
import useFetch from '../hooks/useFetch';

const PHOTOS_API = 'https://jsonplaceholder.typicode.com/photos';

function Posts() {
  const [limit, setLimit] = useState(40);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const { data, loading, error } = useFetch(isOnline ? PHOTOS_API : null);

  // Listen for online/offline events
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Infinite scroll handler
  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 &&
      !loading &&
      data &&
      limit < data.length
    ) {
      setLimit(prev => prev + 40);
    }
  }, [loading, data, limit]);

  useEffect(() => {
    if (isOnline) {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll, isOnline]);

  return (
    <div className="photos-wrapper">
      <h2 className="photos-title">Photos</h2>
      {!isOnline && (
        <div className="error">Failed to fetch: No internet connection</div>
      )}
      {error && <div className="error">Error: {error}</div>}
      <div className="photos-grid">
        {isOnline && data &&
          data.slice(0, limit).map(photo => (
            <div className="photo-card" key={photo.id}>
              <div
                className="photo-img"
                style={{
                  background: `url(${photo.thumbnailUrl}) center/cover, ${getRandomColor()}`,
                }}
              >
                600 x 600
              </div>
              <div className="photo-caption">{photo.title}</div>
            </div>
          ))}
      </div>
      {isOnline && loading && <div className="loader">Loading...</div>}
    </div>
  );
}

function getRandomColor() {
  const colors = [
    '#a3e635', '#a21caf', '#22d3ee', '#f43f5e', '#6366f1', '#fbbf24', '#0ea5e9', '#84cc16'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

export default Posts;