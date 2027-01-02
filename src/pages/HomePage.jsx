import React from 'react';
import DecorationsPage from './DecorationsPage.jsx';

export default function HomePage({
  savedIds,
  onToggleSave,
  city,
  externalSearch,
  onSearchChange,
}) {
  return (
    <DecorationsPage
      savedIds={savedIds}
      onToggleSave={onToggleSave}
      city={city}
      externalSearch={externalSearch}
      onSearchChange={onSearchChange}
    />
  );
}
