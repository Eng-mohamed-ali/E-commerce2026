import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./views/home";
import Blog from "./views/blog";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </Router>
  );
}

export default App;
