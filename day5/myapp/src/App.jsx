import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');

  const addStudent = () => {
    const newStudent = { name, course,year};
    setStudents([...students, newStudent]);
    setName('');
    setCourse('');
    setYear('');
  };

  const deleteStudent = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };
  // ...same state and functions

  return (
    <div className="container">
      <h1>Student Directory</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        placeholder="Course"
      />
      <input
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="Year"
      />
      <button onClick={addStudent}>Add</button>

      {students.map((s, index) => (
        <div key={index} className="card">
          <h3>{s.name}</h3>
          <p>{s.course}</p>
          <p>{s.year}</p>
          <button onClick={() => deleteStudent(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
export default App;

