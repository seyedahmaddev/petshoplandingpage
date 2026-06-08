import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import MainLayout from './components/MainLayout';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path='about' element={<Home />} />
          <Route path='contact' element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
