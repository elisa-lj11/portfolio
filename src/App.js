// src/App.js
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './components/Home';
import Flow from './pages/Flow';
import Spaceship from './pages/Spaceship';
import OrgASMR from './pages/OrgASMR';
import Strivr from './pages/Strivr';
import LocalHive from './pages/LocalHive';
import HiFi from './pages/HiFi';
import ImmersiveMedia from './pages/ImmersiveMedia';
import Window from './pages/Window';
import MentalMeter from './pages/MentalMeter';
import CrowCrew from './pages/CrowCrew';

// No node visible
import DecolonizeSpace from './pages/DecolonizeSpace';

import WhoAmI from './pages/WhoAmI';
import Accessible from './pages/Accessible';
import NotFound from './pages/NotFound';

import './assets/style/fonts.css';

const App = () => {
  useEffect(() => {
    // Decode hash manually only if required
    const initialHash = window.location.hash;

    try {
      const decodedHash = decodeURIComponent(initialHash);
      if (decodedHash !== initialHash) {
        window.location.hash = decodedHash;
      }
    } catch (e) {
      if (process.env.IS_DEVELOPMENT) console.error("Error decoding hash: ", e);
      window.location.hash = initialHash;
    }
  }, []);

  return (
    <div className="App">
      <Router>
        <Routes>
          {/* Update node map in OrbitingNodes.js with new routes */}
          <Route path="/" element={< Home />} />
          <Route path="/flow" element={< Flow />} />
          <Route path="/spaceship" element={< Spaceship />} />
          <Route path="/strivr" element={< Strivr />} />
          <Route path="/orgasmr" element={< OrgASMR />} />
          <Route path="/local-hive" element={< LocalHive />} />
          <Route path="/hifi" element={< HiFi />} />
          <Route path="/immersive-media" element={< ImmersiveMedia />} />
          <Route path="/window" element={< Window />} />
          <Route path="/mental-meter" element={< MentalMeter />} />
          <Route path="/crow-crew" element={< CrowCrew />} />
          <Route path="/decolonize-space" element={< DecolonizeSpace />} />
          {/* About Me page */}
          <Route path="/who-am-i" element={< WhoAmI />} />
          {/* Accessibility page */}
          <Route path="/simple-view" element={< Accessible />} />
          {/* Catch-all route for 404 Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
