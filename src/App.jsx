import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Solo dejamos la importación de la página que sí funciona
import DepartmentsPage from "./pages/department/departmentsPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Al abrir la app, vamos directo a la tabla */}
        <Route path="/" element={<Navigate to="/departments" />} />
        
        {/* Única ruta activa */}
        <Route path="/departments" element={<DepartmentsPage />} />

        {/* Cualquier otra ruta nos regresa a la tabla */}
        <Route path="*" element={<Navigate to="/departments" />} />
      </Routes>
    </Router>
  );
}

export default App;