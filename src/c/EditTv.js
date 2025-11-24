import { useState } from 'react';
import "../styles/edit.css";
import "../styles/admin.css";
import { useNavigate } from "react-router-dom";


const EditSeries = () => {
  const navigate = useNavigate();
  const [series, setSeries] = useState([]);
  const [name, setName] = useState('');
  const [genre, setGenre] = useState('');
  const [duration, setDuration] = useState('');
  const [production, setProduction] = useState('');
  const [cast, setCast] = useState('');
  const [date, setDate] = useState('');
  const [country, setCountry] = useState('');
  const [topic, setTopic] = useState('');
  const [seasons, setSeasons] = useState('');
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

  const handleAddSeries = () => {
    if (name && genre && duration && production && cast && date && country && topic && seasons && image) {
      
      const newSeries = { name, genre, duration, production, cast, date, country, topic, seasons,  image };

      setSeries([...series, newSeries]);

      setName(''); 
      setGenre(''); 
      setDuration('');
      setProduction(''); 
      setCast(''); 
      setDate('');
      setCountry(''); 
      setTopic(''); 
      setSeasons('');
      setImage('');
    }
  };

  const handleRemove = (index) => {
    setSeries(series.filter((_, i) => i !== index));
  };

  return (
    <div className="editMoviesContainer">
      <h1 className='editMoviesTitle'>Add TV-Show</h1>
      <div className="editForm">
        <input className='editInput' type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name..." />
        <input className='editInput' type="text" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Genre..." />
        <input className='editInput' type="number" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="Duration..." />
        <input className='editInput' type="text" value={production} onChange={(e) => setProduction(e.target.value)} placeholder="Production..." />
        <input className='editInput' type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input className='editInput' type="text" value={cast} onChange={(e) => setCast(e.target.value)} placeholder="Cast..." />
        <input className='editInput' type="text" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country..." />
        <input className='editInput' type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic..." />
        <input className='editInput' type="number" value={seasons} onChange={(e) => setSeasons(e.target.value)} placeholder="Seasons..." />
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
        <button className='editButton' onClick={handleAddSeries}>Add TV-Show</button>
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
            <th>Seasons</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody >
          {series.map((s, index) => (
            <tr key={index}>
              <td>{s.name}</td>
              <td>{s.genre}</td>
              <td>{s.duration}</td>
              <td>{s.production}</td>
              <td>{s.date}</td>
              <td>{s.cast}</td>
              <td>{s.country}</td>
              <td>{s.topic}</td>
              <td>{s.seasons}</td>
              <td><img src={s.image} alt={s.name} width="50" /></td>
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

export default EditSeries;