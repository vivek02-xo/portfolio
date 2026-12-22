import './App.css';
import {BrowserRouter, Routes , Route} from "react-router";
import About from "./Landing_Page/HomePage/Home.js";
import Projects from "./Landing_Page/ProjectsPage/Home.js";
import Research from "./Landing_Page/ResearchPage/Home.js";
import Connect from "./Landing_Page/ConnectPage/Home.js";
import Learning from "./Landing_Page/LearningPage/Home.js";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<About/>} />
      <Route path='/projects' element={<Projects/>} />
      <Route path='/research' element={<Research/>} />
      <Route path='/connect' element={<Connect/>} />
      <Route path="learning" element={<Learning/>}/>


    </Routes>
    </BrowserRouter>
  );
}

export default App;
