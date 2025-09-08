import "./App.css";
import Header from "./Header";
import Sidebar from "./Sidebar";
import SearchPage from "./SearchPage";
import RecommendedVideo from "./RecommendedVideo"; // ose RecommendedVideos
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="app">
      <Router>
        <Header />
        <Routes>
          {/* Rruga për search */}
          <Route
            path="/search/:searchTerm"
            element={
              <div className="app_page">
                <Sidebar />
                <SearchPage />
              </div>
            }
          />

          {/* Rruga kryesore */}
          <Route
            path="/"
            element={
              <div className="app_page">
                <Sidebar />
                <RecommendedVideo /> 
              </div>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
