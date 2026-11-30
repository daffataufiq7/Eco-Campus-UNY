import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LoadingState } from './components/common/LoadingState';
import { Home } from './pages/Home';

const Education = lazy(() =>
  import('./pages/Education').then((m) => ({ default: m.Education }))
);
const Research = lazy(() =>
  import('./pages/Research').then((m) => ({ default: m.Research }))
);
const Game = lazy(() =>
  import('./pages/Game').then((m) => ({ default: m.Game }))
);
const PhotoBooth = lazy(() =>
  import('./pages/PhotoBooth').then((m) => ({ default: m.PhotoBooth }))
);
const Campaign = lazy(() =>
  import('./pages/Campaign').then((m) => ({ default: m.Campaign }))
);
const About = lazy(() =>
  import('./pages/About').then((m) => ({ default: m.About }))
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound }))
);

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingState />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/edukasi" element={<Education />} />
          <Route path="/data" element={<Research />} />
          <Route path="/game" element={<Game />} />
          <Route path="/game/play" element={<Game />} />
          <Route path="/game/result" element={<Game />} />
          <Route path="/game/photobooth" element={<PhotoBooth />} />
          <Route path="/photobooth" element={<PhotoBooth />} />
          <Route path="/kampanye" element={<Campaign />} />
          <Route path="/tentang" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
