import Header from './Header';
import SideSocials from './SideSocials';
import Footer from './Footer';
import RouteTransition from './RouteTransition';
import usePageMotion from '../hooks/usePageMotion';
import useHeaderMotion from '../hooks/useHeaderMotion';

export default function Layout({ showSideSocials = false, children }) {
  // Selector-driven, so every route is choreographed without per-page wiring.
  const scope = usePageMotion();
  useHeaderMotion();

  return (
    <div className="page" ref={scope}>
      <RouteTransition />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      {showSideSocials && <SideSocials />}
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
