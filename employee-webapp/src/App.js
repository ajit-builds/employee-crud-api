import './App.css';
import Employee from './componenets/employee';
import AddEmployee from './componenets/addemployee';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Employee />} />
          <Route path="/add" element={<AddEmployee />} />
          <Route path="/edit/:id" element={<AddEmployee />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App; 