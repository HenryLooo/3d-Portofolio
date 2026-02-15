import ScrollExperience from "./components/ScrollExperience";
import HtmlOverlay from "./components/HtmlOverlay";
import Navbar from "./components/Navbar";
import useMobile from "./hooks/useMobile";

const App = () => {
  const isMobile = useMobile();
  return (
    <div className="relative w-full h-screen">
      <Navbar />
      <ScrollExperience isMobile={isMobile} />
      <HtmlOverlay isMobile={isMobile} />
    </div>
  );
};

export default App;
