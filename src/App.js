import './App.css';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home'
import MoviesNew from './pages/MoviesNew/MoviesNew'
import AboutUs from './pages/AboutUs/AboutUs' 
import './styles/variables.css'
import './styles/global.css'
function App() {
  return (
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home/>} />
        <Route path="/Movies" element={<MoviesNew/>} />
        <Route path="/AboutUs" element={<AboutUs/>} />
      </Route>
    </Routes>
  );
}

export default App;
