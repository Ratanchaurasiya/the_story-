import React from 'react';
import AscentHero from '../components/home/ascent-hero';
import Manifesto from '../components/home/manifesto';
import PaintRoom from '../components/home/paint-room';
import Rooms from '../components/home/rooms';
import ScaleStatement from '../components/home/scale-statement';
import PodiumSlider from '../components/home/podium-slider';
import BrochureStory from '../components/home/brochure-story';
import Makers from '../components/home/makers';
import BrochureSection from '../components/sections/brochure-section';
import SiteVisitSection from '../components/sections/site-visit-section';
import '../styles/home.css';

export default function HomePage({ onOpenBrochure, onShowToast }) {
  return (
    <>
      <AscentHero />
      <Manifesto />
      <PaintRoom />
      <Rooms />
      <ScaleStatement />
      <PodiumSlider />
      <BrochureStory onOpenBrochure={onOpenBrochure} />
      <Makers />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
      <SiteVisitSection onShowToast={onShowToast} />
    </>
  );
}
