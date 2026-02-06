import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Auth from "./pages/Auth";
import Channel from "./pages/Channel";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch/:videoId" element={<Watch />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/channel" element={<Channel />} />
      </Routes>
    </div>
  );
}

export default App;
