import ScrollExperience from "./components/ScrollExperience";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="relative w-full h-screen">
      <Navbar />
      <ScrollExperience />
    </div>
  );
};

export default App;
