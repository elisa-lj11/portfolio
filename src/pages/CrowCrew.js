// src/pages/CrowCrew.js
// Master of Design thesis, UC Berkeley, Fall 2026: "The Crux of the Crow Crew."
// Text is condensed from the final thesis. Photos are the individual originals
// behind the thesis figures; the survey QR codes and a personal note on the
// schedule are blurred, as they were in the thesis.
import React, { useState } from 'react';
import PageTemplate from '../components/PageTemplate';

import nestHeroImageUrl from '../assets/images/crow-crew/nest-hero.webp';
import burningManDomeImageUrl from '../assets/images/crow-crew/burning-man-dome.webp';
import fieldMealImageUrl from '../assets/images/crow-crew/field-meal.webp';
import fieldStageImageUrl from '../assets/images/crow-crew/field-stage.webp';
import fieldShrineImageUrl from '../assets/images/crow-crew/field-shrine.webp';
import fieldVrImageUrl from '../assets/images/crow-crew/field-vr.webp';
import fieldDiyStageImageUrl from '../assets/images/crow-crew/field-diy-stage.webp';
import fieldVanDjImageUrl from '../assets/images/crow-crew/field-van-dj.webp';
import protoPillowImageUrl from '../assets/images/crow-crew/proto-pillow.webp';
import protoSpaghettiImageUrl from '../assets/images/crow-crew/proto-spaghetti.webp';
import protoWingspanImageUrl from '../assets/images/crow-crew/proto-wingspan.webp';
import protoMinidomeImageUrl from '../assets/images/crow-crew/proto-minidome.webp';
import poemImageUrl from '../assets/images/crow-crew/poem.webp';
import scheduleImageUrl from '../assets/images/crow-crew/schedule.webp';
import welcomeTableImageUrl from '../assets/images/crow-crew/welcome-table.webp';
import assemblyImageUrl from '../assets/images/crow-crew/assembly.webp';
import sprayImageUrl from '../assets/images/crow-crew/spray.webp';
import branchesImageUrl from '../assets/images/crow-crew/branches.webp';
import paintingTableImageUrl from '../assets/images/crow-crew/painting-table.webp';
import craftingImageUrl from '../assets/images/crow-crew/crafting.webp';
import cardsHungImageUrl from '../assets/images/crow-crew/cards-hung.webp';
import djImageUrl from '../assets/images/crow-crew/dj.webp';
import ledsImageUrl from '../assets/images/crow-crew/leds.webp';
import patternsImageUrl from '../assets/images/crow-crew/patterns.webp';
import crewInsideImageUrl from '../assets/images/crow-crew/crew-inside.webp';
import zineCoverImageUrl from '../assets/images/crow-crew/zine-cover.webp';
import zineLetterImageUrl from '../assets/images/crow-crew/zine-letter.webp';
import zineToolsImageUrl from '../assets/images/crow-crew/zine-tools.webp';
import zineStagesImageUrl from '../assets/images/crow-crew/zine-stages.webp';

// 10-second clips from the build, cut for the Gate 3 presentation
import buildDay1VideoUrl from '../assets/images/crow-crew/build-day-1.mp4';
import buildDay1PosterImageUrl from '../assets/images/crow-crew/build-day-1-poster.webp';
import buildDay2VideoUrl from '../assets/images/crow-crew/build-day-2.mp4';
import buildDay2PosterImageUrl from '../assets/images/crow-crew/build-day-2-poster.webp';
import miniDomeVideoUrl from '../assets/images/crow-crew/mini-dome.mp4';
import miniDomePosterImageUrl from '../assets/images/crow-crew/mini-dome-poster.webp';

// A single image, centered, with a caption underneath
const Figure = ({ src, alt, caption, width = '100%' }) => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', textAlign: 'center' }}>
    <figure>
      <img
        src={src}
        alt={alt}
        style={{ width, display: 'inline-block' }}
        loading="lazy"
        decoding="async"
      />
      <figcaption>{caption}</figcaption>
    </figure>
  </div>
);

// A wrapping grid of photos, each cropped to the same shape with its own caption
const Gallery = ({ items, aspectRatio = '4 / 3', minWidth = '200px' }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', margin: '16px 0' }}>
    {items.map(({ src, alt, caption, position = 'center' }) => (
      <figure key={src} style={{ flex: `1 1 ${minWidth}`, maxWidth: '100%', margin: 0, textAlign: 'center' }}>
        <img
          src={src}
          alt={alt}
          style={{ width: '100%', aspectRatio, objectFit: 'cover', objectPosition: position, display: 'block' }}
          loading="lazy"
          decoding="async"
        />
        {caption && <figcaption style={{ marginTop: '6px' }}>{caption}</figcaption>}
      </figure>
    ))}
  </div>
);

// Short silent clips side by side, loaded only when played
const Clips = ({ items }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', margin: '16px 0' }}>
    {items.map(({ src, poster, caption }) => (
      <figure key={src} style={{ flex: '1 1 260px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
        <video preload="none" controls loop muted playsInline poster={poster} className="responsive-video">
          <source src={src} type="video/mp4" />
        </video>
        <figcaption style={{ marginTop: '6px' }}>{caption}</figcaption>
      </figure>
    ))}
  </div>
);

const CrowCrew = () => {
  const [refs, setRefs] = useState([]);

  const generateRefsFromDOM = (generateRefsFunction) => {
    generateRefsFunction();
  };

  return (
    <PageTemplate
      refs={refs}
      setRefs={setRefs}
      generateRefsFromDOM={generateRefsFromDOM}
    >
      <div className="section" id='overview'>
        <h2 style={{ display: 'none' }}>Overview</h2>
        <h1>Crow Crew: Co-Creating Community</h1>
        <Figure
          src={nestHeroImageUrl}
          alt='Elisa inside The Nest, a dome woven with branches over a floor of colorful blankets and cushions'
          caption='The Nest, end of day two. Photo by a friend.'
        />
        <br></br>
        <p>
          My Master of Design thesis at UC Berkeley asks: <b>how can liminal events use technology to foster community?</b> To find out, I designed The Nest, a two-day build where 40 friends and strangers, who became Crow Crew, turned a metal dome into a nest.
        </p>
        <ul>
          <li><b>Timeline:</b> September to December 2026</li>
          <li><b>Role:</b> researcher, designer, and host (co-hosted with Dr. Bird)</li>
          <li><b>Methods:</b> 20 interviews, 3 field events, 4 prototypes, a two-day build, and surveys at check-in, check-out, and three weeks later</li>
          <li><b>Outcomes:</b> an analysis of how technology shaped connection, and a speculative zine for future organizers</li>
        </ul>
        <p>
          The short answer: technology on its own didn't explain how well people connected. The intention people brought to it did.
        </p>
      </div>
      <hr className="solid"></hr>
      <div className="section" id='motivation'>
        <h2>Motivation</h2>
        <p>
          At my first Burning Man in 2022, I helped a crew of loosely connected friends build a 25-foot steel dome. We spent two months solving engineering, logistics, and weather problems together, and that shared effort is what made the week transformative.
        </p>
        <Figure
          src={burningManDomeImageUrl}
          alt='Elisa on top of a 25-foot dome at Burning Man'
          caption='On the dome my crew built for Burning Man, 2022. Photo by a friend.'
          width='60%'
        />
        <p>
          Yet it's a lonely moment: the U.S. Surgeon General has named loneliness an epidemic, and much of our technology pulls attention to private screens or, like generative AI, makes things <i>for</i> us instead of <i>with</i> us. I wanted to know which uses of technology help people build something together, and which stand in for the building.
        </p>
      </div>
      <hr className="solid"></hr>
      <div className="section" id='research'>
        <h2>Research</h2>
        <p>
          I interviewed 20 artists and organizers, from immersive theater enthusiasts to DIY VR festival coordinators to a co-founder of Burning Man, and joined three events: a weekend art campout, a DIY music festival, and a music festival in VRChat.
        </p>
        <Gallery
          minWidth='240px'
          items={[
            { src: fieldMealImageUrl, alt: 'Elisa serving a large bowl of food at a campout community meal', caption: 'Serving the community meal at a campout (photo by a friend)' },
            { src: fieldStageImageUrl, alt: 'A campout stage at night hung with pink lanterns', caption: 'The campout stage at night' },
            { src: fieldShrineImageUrl, alt: 'A shrine with cushions, fabric banners and offerings', caption: 'A campout shrine that inspired The Nest' },
            { src: fieldVrImageUrl, alt: 'A kaleidoscopic, neon-green virtual venue in VRChat', caption: 'A music festival in VRChat' },
            { src: fieldDiyStageImageUrl, alt: 'A handmade stage outlined in string lights at night', caption: 'A handmade stage at a DIY festival' },
            { src: fieldVanDjImageUrl, alt: 'A DJ booth built inside a camper van, with the DJ blurred', caption: 'A DJ "stage" inside a camper van' },
          ]}
        />
        <p style={{ textAlign: 'center' }}><i>Photos by me unless noted; other people's faces are blurred.</i></p>
        <p>
          Three patterns held across interviews and events:
        </p>
        <ul>
          <li><b>Effort, learning, and play bond people.</b> "We all learned stuff about how we operate under pressure," said a theme camp lead.</li>
          <li><b>Good events favor makers over spectators.</b> A VR event creator described "much more of a community built around it rather than simply an audience."</li>
          <li><b>Technology connects or divides, depending on intention.</b> People "come because of an intention," said a sound collective organizer, "not because there was like a video with cool lights."</li>
        </ul>
        <p>
          From these, I named three qualities of a meaningful event: <b>transformation</b>, <b>belonging</b>, and <b>lasting connection</b>.
        </p>
      </div>
      <hr className="solid"></hr>
      <div className="section" id='prototypes'>
        <h2>Prototypes</h2>
        <p>
          Each small gathering changed the next:
        </p>
        <ul>
          <li><b>Pillow fort:</b> people enjoyed it but didn't help build it. <i>Make the space together.</i></li>
          <li><b>Spaghetti nest challenge:</b> teams bonded, but scoring created rivalry. <i>Keep the goal, drop the competition.</i></li>
          <li><b>Wingspan board game:</b> fun, but individual, with a clear loser. <i>Give everyone one shared goal.</i></li>
          <li><b>1/10 nest model:</b> sturdy, but building alone was no fun. <i>Always build with someone.</i></li>
        </ul>
        <Gallery
          aspectRatio='3 / 4'
          minWidth='130px'
          items={[
            { src: protoPillowImageUrl, alt: 'A pillow fort draped in a purple galaxy blanket', caption: 'Pillow fort, Sept. 23' },
            { src: protoSpaghettiImageUrl, alt: 'A nest made of spaghetti and tape, holding an egg', caption: 'Spaghetti nest, Oct. 23' },
            { src: protoWingspanImageUrl, alt: 'The Wingspan board game laid out on a table', caption: 'Wingspan, Oct. 27' },
            { src: protoMinidomeImageUrl, alt: 'A 1/10 scale dome model woven with small branches', caption: '1/10 nest model, Nov. 2' },
          ]}
        />
        <Clips
          items={[
            { src: miniDomeVideoUrl, poster: miniDomePosterImageUrl, caption: 'Assembling the 1/10 model' },
          ]}
        />
      </div>
      <hr className="solid"></hr>
      <div className="section" id='the-nest'>
        <h2>The Nest</h2>
        <p>
          I designed The Nest as a container for creativity: a shared theme, a loose schedule, and bird names as pseudonyms, leaving what happened inside to the crew. The invitation was a poem about a crow that has lost its nest and asks other birds to help build a new one.
        </p>
        <Figure
          src={poemImageUrl}
          alt='Hand-lettered poem beside a drawing of a crow in a tree: "Crow crew, hear me coo... with sticks and feathers we build together, may this nest once again stand"'
          caption='The call for Crow Crew, a poem I wrote and hand-lettered.'
          width='60%'
        />
        <p>
          On November 7 and 8, the crew rebuilt a metal geodesic dome, spray painted it brown, and covered it with branches, flowers, lights, paintings, origami cranes, and Polaroids until it became a nest people could sit inside.
        </p>
        <Clips
          items={[
            { src: buildDay1VideoUrl, poster: buildDay1PosterImageUrl, caption: 'Day one' },
            { src: buildDay2VideoUrl, poster: buildDay2PosterImageUrl, caption: 'Day two' },
          ]}
        />
        <Gallery
          minWidth='200px'
          items={[
            { src: assemblyImageUrl, alt: 'Crew members assembling the metal dome frame together', caption: 'Assembling the frame', position: 'center 75%' },
            { src: sprayImageUrl, alt: 'The bare dome frame in the backyard on cardboard, ready for spray paint', caption: 'Ready for spray paint' },
            { src: branchesImageUrl, alt: 'Crew members preparing branches on a tarp', caption: 'Preparing branches' },
            { src: cardsHungImageUrl, alt: 'Hand-made cards and Polaroids hung on the nest', caption: 'Cards and Polaroids on the nest' },
          ]}
        />
        <p>
          Three things ran through the weekend:
        </p>
        <ul>
          <li><b>Skill share:</b> sign-up sheets for what each person could teach and wanted to learn.</li>
          <li><b>Chosen technology:</b> Partiful invitations, QR code surveys, Claude for planning materials, a DJ setup, and LED lights from an invited specialist. I left phone use up to everyone.</li>
          <li><b>Surveys:</b> linked by bird name, at check-in, at check-out, and three weeks later.</li>
        </ul>
        <Figure
          src={welcomeTableImageUrl}
          alt='A welcome table with a bird-print tablecloth holding the skill share sheet, the 1/10 nest model, a Polaroid camera, the check-in flyer, the schedule and the swap branch sheet'
          caption='The welcome table: skill share sheet, check-in flyer (QR codes blurred), schedule, and a Polaroid camera.'
        />
        <Figure
          src={scheduleImageUrl}
          alt='Hand-lettered schedule titled "birdy thirty: the nest build, loose flight plan for Elisa&#39;s crow crew," with crows flying down the right side'
          caption='The loose flight plan I hand-lettered for the crew. A personal note is blurred.'
          width='70%'
        />
        <Gallery
          minWidth='180px'
          items={[
            { src: paintingTableImageUrl, alt: 'Crew members painting small canvases at the craft table', caption: 'Painting at the shared tables' },
            { src: craftingImageUrl, alt: 'Crew members crafting at the supply table', caption: 'The craft table' },
            { src: patternsImageUrl, alt: 'Two crew members inside the nest holding up colored-in mandala patterns', caption: 'AI-generated patterns, colored by hand' },
          ]}
        />
        <Gallery
          minWidth='180px'
          items={[
            { src: djImageUrl, alt: 'A crew member at a turntable and mixer setup in the backyard', caption: 'The DJ setup' },
            { src: ledsImageUrl, alt: 'A crew member wearing a strand of red lights at night', caption: 'Wearing the lights at night', position: 'center 25%' },
          ]}
        />
        <p style={{ textAlign: 'center' }}><i>Photos and clips of The Nest by Crow Crew members.</i></p>
      </div>
      <hr className="solid"></hr>
      <div className="section" id='findings'>
        <h2>Findings</h2>
        <p>
          35 people checked in, and more than half knew three or fewer people coming. 25 of the 27 who checked out rated the weekend "Great," and every one of them met at least one new person they'd want to talk to again.
        </p>
        <Figure
          src={crewInsideImageUrl}
          alt='A dozen crew members sitting together inside the nest'
          caption='Crow Crew inside the nest.'
        />
        <ul>
          <li><b>Making the place is what people remember.</b> 18 of 27 named making something or being in the nest as their favorite part.</li>
          <li><b>The grind is part of the bond.</b> Building against a deadline made people get creative and depend on each other.</li>
          <li><b>Belonging needs a say, not just a task.</b> 24 of 27 felt a bond with the crew, but only 13 of 26 felt they'd be missed. That feeling came mostly to people who came both days and held roles that suited them.</li>
          <li><b>Meeting strangers has to be designed.</b> Most teaching happened in the moment, not through the skill share sheets. Mixers like games, dancing, and shared meals need to be planned in.</li>
          <li><b>Technology is neither the problem nor the fix.</b> It connected people when it gave them a shared focus, like the DJ gear, and isolated them when one person used it alone, like debugging the LED controller. Generative AI lowered the barrier to creative risk, but artists and organizers said work that feels too much like AI turns them away.</li>
        </ul>
      </div>
      <hr className="solid"></hr>
      <div className="section" id='zine'>
        <h2>Speculative Zine</h2>
        <p>
          To carry these lessons forward, I hand-drew <i>A Crow's Field Guide to Liminal Events</i>, set in 2056. A crow looks back on the first Nest, whose builders scattered and started nests of their own, and today's technologies appear evolved, each with what it gives and what it takes.
        </p>
        <Gallery
          aspectRatio='1 / 1'
          minWidth='260px'
          items={[
            { src: zineCoverImageUrl, alt: "Zine cover: a crow on a branch holding a twig, titled A Crow's Field Guide to Liminal Events (2056)", caption: 'The cover' },
            { src: zineLetterImageUrl, alt: 'Handwritten letter from a crow in 2056 beside a drawing of a nest in a tree', caption: 'A letter from a crow in 2056' },
          ]}
        />
        <Figure
          src={zineToolsImageUrl}
          alt='Zine page titled "Every tool gives and takes," pairing four evolved technologies with what each gives and takes, and three practices for organizers'
          caption='"Every tool gives and takes."'
        />
        <p>
          Its centerpiece turns the findings into five stages of community: <b>land</b> (mix with intention), <b>bond</b> (let the grind bond you), <b>weave</b> (invite people to change the course), <b>matter</b> (share the lead), and <b>carry</b> (bring people back, and they'll bring the nest to others).
        </p>
        <Figure
          src={zineStagesImageUrl}
          alt='Zine spread titled "Community is built in stages" with five concentric rings'
          caption='"Community is built in stages."'
        />
      </div>
      <hr className="solid"></hr>
      <div className="section" id='reflection'>
        <h2>Reflection</h2>
        <p>
          The Nest was one weekend with one crew, many of whom already knew each other, and everything was self-reported to their host. I still don't know how long these connections will last, or how the pattern holds at larger or fully online events. My graduate exhibition reuses the dome and lights and leaves room for visitors to add their own art, to see whether strangers feel invited in when they can add to the space.
        </p>
        <p>
          The Nest was never meant to be permanent. What I hope stays is the feeling of having made something with other people, and the confidence to do it again. If you've been waiting for an invitation to build a liminal event of your own, let this be it.
        </p>
      </div>
    </PageTemplate>
  );
};

export default CrowCrew;
