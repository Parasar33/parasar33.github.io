import { ThemeProvider } from './app/ThemeProvider.jsx';
import { TraceProvider } from './app/TraceProvider.jsx';
import { HOPS } from './data/hops.js';

import TopBar from './features/chrome/TopBar/TopBar.jsx';
import TraceRail from './features/chrome/TraceRail/TraceRail.jsx';
import TraceConsole from './features/chrome/TraceConsole/TraceConsole.jsx';
import Shortcuts from './features/chrome/Shortcuts/Shortcuts.jsx';
import Footer from './features/chrome/Footer/Footer.jsx';

import Hero from './features/hero/Hero.jsx';
import Experience from './features/experience/Experience.jsx';
import Stack from './features/stack/Stack.jsx';
import Deployments from './features/deployments/Deployments.jsx';
import Response from './features/response/Response.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <TraceProvider hops={HOPS}>
        <TopBar />
        <TraceRail />
        <TraceConsole />
        <Shortcuts />

        <main>
          <Hero />
          <Experience />
          <Stack />
          <Deployments />
          <Response />
        </main>

        <Footer />
      </TraceProvider>
    </ThemeProvider>
  );
}
