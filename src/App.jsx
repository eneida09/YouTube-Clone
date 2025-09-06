import { useState } from "react";
import "./App.css";
import Header from "./Header";
import Sidebar from "./Sidebar";
import RecommendedVideo from "./RecommendedVideo";
function App() {
  return (
    <div className="app">
      <Header />
      <div className="app_page">
        <Sidebar />
      <RecommendedVideo/>
      </div>
    </div>
  );
}

export default App;
