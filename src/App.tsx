import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DocLoader from './DocLoader';

const App: React.FC = () => {
  return (
    <Routes>
      {/* All /docs/* paths → DocLoader (splat param handles sub-routes) */}
      <Route path="/docs/*" element={<DocLoader />} />

      {/* Root → first doc page */}
      <Route path="/" element={<Navigate to="/docs/introduction" replace />} />

      {/* Anything else → first doc page */}
      <Route path="*" element={<Navigate to="/docs/introduction" replace />} />
    </Routes>
  );
};

export default App;
