import usePageTitle from '../hooks/usePageTitle.js';
import HeroSlider from '../components/HeroSlider.jsx';
import WelcomePopup from '../components/WelcomePopup.jsx';
import { AllRound, CtaRow, FacilitiesGrid, Insights, Location, NewProgram, StayConnected, Updates, Welcome } from '../components/home/Sections.jsx';

export default function Home() {
  usePageTitle('');
  return (
    <>
      <HeroSlider />
      <CtaRow />
      <Welcome />
      <AllRound />
      <NewProgram />
      <Updates />
      <Insights />
      <FacilitiesGrid />
      <StayConnected />
      <Location />
      <WelcomePopup />
    </>
  );
}
