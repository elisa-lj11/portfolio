// src/pages/Accessible.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageTemplate from '../components/PageTemplate';
import PROJECTS from '../data/projects';

import crowCrewImageUrl from '../assets/images/crow-crew/nest-hero.webp';
import flowImageUrl from '../assets/images/accessible/flow.webp';
import spaceshipImageUrl from '../assets/images/accessible/spaceship.webp';
import strivrImageUrl from '../assets/images/accessible/strivr.webp';
//import mentalMeterImageUrl from '../assets/images/accessible/mental-meter.webp';
import orgasmrImageUrl from '../assets/images/accessible/orgasmr.webp';
import localHiveImageUrl from '../assets/images/accessible/local-hive.webp';
import hifiImageUrl from '../assets/images/accessible/hifi.webp';
import immersiveMediaImageUrl from '../assets/images/accessible/rv-vr.webp';
import windowImageUrl from '../assets/images/accessible/window.webp';

const Accessible = () => {
  const [refs, setRefs] = useState([]);
  const navigate = useNavigate(); // Hook to navigate between routes

  // Function to be used in PageTemplate and passed down
  const generateRefsFromDOM = (generateRefsFunction) => {
    generateRefsFunction();  // Call the function that scans the DOM and sets the refs
  };

  // Titles and ordering come from the shared project list; only the imagery is
  // specific to this page. Adding a project there adds it here automatically.
  const projectImages = {
    'crow-crew': crowCrewImageUrl,
    'flow': flowImageUrl,
    'spaceship': spaceshipImageUrl,
    'strivr': strivrImageUrl,
    //'mental-meter': mentalMeterImageUrl,
    'orgasmr': orgasmrImageUrl,
    'local-hive': localHiveImageUrl,
    'hifi': hifiImageUrl,
    'immersive-media': immersiveMediaImageUrl,
    //'window': windowImageUrl,
  };

  const sectionData = PROJECTS.map(({ id, title }) => ({
    id,
    title,
    imageUrl: projectImages[id],
  }));

  const handleNavigate = (id) => {
    navigate(`/${id}`);
  };

  return (
    <PageTemplate
      refs={refs} 
      setRefs={setRefs} 
      generateRefsFromDOM={generateRefsFromDOM}
    >
      <div className="section" id='overview'>
        <h2 style={{ display: 'none' }}>Overview</h2>
        <h1>ELISA LUPIN-JIMENEZ, creative technologist and space nerd</h1>
        <h3>(Simple view)</h3>
        <p>
          A far-out portfolio of my projects from work, school, and leisure. Select a button to get a deeper look. 
        </p>
        <p>
          <button
            className="button-link"
            onClick={() => handleNavigate('who-am-i')}
          >
            Who am I?
          </button>
        </p>
      </div>
      <hr className="solid" />
      <div className="grid-container">
        {sectionData.map(section => (
          <div
            key={section.id}
            className="button-accessible"
            onClick={() => handleNavigate(section.id)}
            style={{ cursor: 'pointer' }}
          >
            <div className="button-title" style={{ backgroundImage: `url(${section.imageUrl})` }}>
              <span>{section.title}</span>
            </div>
          </div>
        ))}
      </div>
    </PageTemplate>
  );
};

export default Accessible;