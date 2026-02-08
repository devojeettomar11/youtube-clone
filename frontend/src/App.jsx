import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Auth from "./pages/Auth";
import Channel from "./pages/Channel";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/watch/:id" element={<Watch />} />

        <Route path="/auth" element={<Auth />} />

        {/* ✅ FIXED ROUTE */}
        <Route path="/my-channel" element={<Channel />} />
      </Routes>
    </Router>
  );
};

export default App;
