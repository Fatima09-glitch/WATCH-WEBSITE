import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from './c/NavBar';
import Footer from './c/Footer';
import Home from './pages/home';
import Movie from './pages/movies';
import Series from "./pages/Tv_Shows"; 
import Profile from "./pages/profile.js";
import Login from "./auth/Login";
import AdminPanel from "./pages/AdminPanel.js";
import RegisterForm from "./auth/RegisterForm.js";
import EditMovies from "./c/Edit.js";
import EditSeries from "./c/EditTv.js";
import { AuthProvider } from "./auth/AuthContext.js";
// import { MovieProvider } from "./c/MovieContext.js";
// import { SeriesProvider } from "./c/SeriesContext.js";
function App() {
  return (
    <div className='App'>
      
      
      <AuthProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movie />} />
          <Route path="/Tv_Shows" element={<Series />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/Edit" element={<EditMovies />} />
          <Route path="/EditTv" element={<EditSeries />} />
         </Routes>
        <Footer/>
      </Router>
    </AuthProvider>
    
    </div>

  );
}

export default App;
