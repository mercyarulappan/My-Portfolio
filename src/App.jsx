import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Lenis from "lenis";
import {GalaxyLoader} from "merix-flow";
import "./index.css";



function App() {
  const [count, setCount] = useState(0);
  

   useEffect(() => {
     const lenis = new Lenis({
       duration: 1.2,
       smoothWheel: true,
     });
     function raf(time) {
       lenis.raf(time);
       requestAnimationFrame(raf);
     }

     requestAnimationFrame(raf);

     return () => lenis.destroy();
   }, []);

  return (
    <>
      <BrowserRouter>
        
          <Routes>
            <Route index element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        
      </BrowserRouter>
    </>
  );
}

export default App
