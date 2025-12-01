import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import Layout from './pages/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Home from './pages/Home.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import './App.css'


function App() {

  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />} />
        <Route path='login' element={<Login />} />
        <Route path='dashboard'
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />

        <Route path='*' element={<h1>404 - Página Não Encontrada</h1>} />
      </Route>
    </Routes>
  );
}

export default App
