import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import ProgressBar from "./components/ProgressBar/ProgressBar";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <ProgressBar />
      <Navbar />
      <Home />
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;