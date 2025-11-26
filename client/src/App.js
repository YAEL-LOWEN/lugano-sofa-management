
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import Hello from './Components/hello';
import Register from './Components/register';
import Login from './Components/login';
import UserCouches from './Components/userCouches';
import AdminCouches from './Components/adminCouches';
import UpdateCouch from './Components/updateCouch';
import AddCouch from './Components/addCouch';
import ShopingCart from './Components/shopingCart';
function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hello" element={<Hello/>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/userCouch" element={<UserCouches />} />
        <Route path="/adminCouch" element={<AdminCouches />} />
        <Route path="/adminCouch/updateCouch/:id" element={<UpdateCouch />} />
        <Route path="/adminCouch/addCouch" element={<AddCouch />} />
        <Route path="/shopingCart" element={<ShopingCart />} />
      </Routes>
  );
}

export default App;