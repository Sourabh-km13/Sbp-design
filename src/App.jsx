import HomePage from "./pages/HomePage";
import { FloatingBlob } from "./components/FloatingBlob";


function App() {
  

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-900 via-black to-red-900 text-white overflow-hidden">
      {/* Floating blobs */}
      <FloatingBlob className="bottom-20 right-20 opacity-30" delay={2} />
      <HomePage/>
      
    </div>
  );
}

export default App;
