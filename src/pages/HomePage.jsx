import React from 'react';
import DecorationsPage from './DecorationsPage.jsx';

export default function HomePage({ savedIds, onToggleSave }) {
  return <DecorationsPage savedIds={savedIds} onToggleSave={onToggleSave} />;
}
