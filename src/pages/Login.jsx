import React, { useState } from 'react';
import { userAuth } from '../context/AuthContext';

export default function Login() {

    const { login } = userAuth();
    const [username, setUsername] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (username.trim()) {
            login(username);

        } else {
            alert('Por favor, digite um nome de usuario');
        }
    };

    return (
        <div className="login-container">
            <h2>Fazer Login</h2>
            <form onSubmit={handleSubmit} className="login-form">
                <input
                    type="text"
                    placeholder="Nome de Usuário (Qualquer um serve)"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <button type="submit">Entrar</button>
            </form>
        </div>
    );
}