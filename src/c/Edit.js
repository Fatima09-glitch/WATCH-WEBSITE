import { useState } from 'react';
import "../styles/edit.css";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

const EditMovies = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [name, setName] = useState('');
  const [genre, setGenre] = useState('');
  const [duration, setDuration] = useState('');
  const [production, setProduction] = useState('');
  const [cast, setCast] = useState('');
  const [date, setDate] = useState('');
  const [country, setCountry] = useState('');
  const [topic, setTopic] = useState('');
  const [image, setImage] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleFileUpload = (file) => {
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleAddMovie = () => {
    if (name && genre && duration && production && cast && date && country && topic && image) {
      
      const newMovie = { name, genre, duration, production, cast, date, country, topic, image };

      setMovies([...movies, newMovie]);

      setName(''); 
      setGenre(''); 
      setDuration('');
      setProduction(''); 
      setCast(''); 
      setDate('');
      setCountry(''); 
      setTopic(''); 
      setImage('');
    }
  };

  const handleRemove = (index) => {
    setMovies(movies.filter((_, i) => i !== index));
  };

  return (
    <div className="editMoviesContainer">
      <h1 className='editMoviesTitle'>Add Movie</h1>
      <div className="editForm">
        <input className='editInput' type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name..." />
        <input className='editInput' type="text" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Genre..." />
        <input className='editInput' type="number" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="Duration..." />
        <input className='editInput' type="text" value={production} onChange={(e) => setProduction(e.target.value)} placeholder="Production..." />
        <input className='editInput' type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input className='editInput' type="text" value={cast} onChange={(e) => setCast(e.target.value)} placeholder="Cast..." />
        <input className='editInput' type="text" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country..." />
        <input className='editInput' type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic..." />
        <div
          className={`dropzone ${dragActive ? "activeDrop" : ""}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById("fileUpload").click()}
        >
          {image ? (
            <img src={image} alt="preview" className="previewImage" />
          ) : (
            <p>Drag & Drop Image Here or Click to Upload</p>
          )}
        </div>

        <input
          id="fileUpload"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />

        
        <button className='editButton' onClick={handleAddMovie}>Add Movie</button>
      </div>

      <div className='editTableContainer'>
      <table className='editTable'>
        <thead >
          <tr >
            <th>Name</th>
            <th>Genre</th>
            <th>Duration</th>
            <th>Production</th>
            <th>Date</th>
            <th>Cast</th>
            <th>Country</th>
            <th>Topic</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody >
          {movies.map((m, index) => (
            <tr key={index}>
              <td>{m.name}</td>
              <td>{m.genre}</td>
              <td>{m.duration}</td>
              <td>{m.production}</td>
              <td>{m.date}</td>
              <td>{m.cast}</td>
              <td>{m.country}</td>
              <td>{m.topic}</td>
              <td><img src={m.image} alt={m.name} width="50" /></td>
              <td><button className='removeButton' onClick={() => handleRemove(index)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <button onClick={() => navigate("/admin")} className="backBtn">
       ⬅ Back to Admin Panel
     </button>
    </div>
  );
};

export default EditMovies;
