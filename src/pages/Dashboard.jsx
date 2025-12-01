import React from 'react';
import { userAuth } from '../context/AuthContext';

export default function Dashboard() {

    const  { user} = userAuth();
    return <h1>Bem-vindo ao seu Dashboard, {user}! Pagina Protegida</h1>

}; 