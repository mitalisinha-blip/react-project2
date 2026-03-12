
// App.jsx or Routes.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Unauthorized from './pages/Unauthorized';
import AdminPage from './pages/AdminPage';
// import { AuthProvider } from './AuthContext';
// import ProtectedRoute from './ProtectedRoute';

const App = () => {
  return (

    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* {Protected routes} */}
        <Route path="/admin" element={<AdminPage />} />

        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </Router >

  );
};

export default App;

































// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;



