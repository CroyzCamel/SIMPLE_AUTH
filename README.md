# 🔐 Sistema de Autenticação e Rotas Protegidas com React

Este projeto é uma aplicação **React (SPA)** focada em arquitetura de segurança e controle de acesso. O objetivo principal foi implementar um fluxo completo de autenticação (Login/Logout) e proteção de rotas privadas utilizando **Context API** e **React Router v6**.

## 🎯 Funcionalidades

* **Autenticação Global:** Gerenciamento de estado de login (`isLoggedIn`) acessível em toda a aplicação via Contexto.
* **Rotas Protegidas:** Implementação de um componente "Guarda" (`ProtectedRoute`) que bloqueia o acesso não autorizado a páginas privadas (como o Dashboard).
* **Redirecionamento Inteligente:**
    * Tentativa de acesso sem login -> Redireciona para `/login`.
    * Login bem-sucedido -> Redireciona para `/dashboard`.
    * Logout -> Redireciona para a Home pública.
* **UX Dinâmica:** A Barra de Navegação (Navbar) altera seus botões dependendo se o usuário está logado ou não.

## 🚀 Tecnologias e Conceitos

* **React.js (Vite)**
* **React Router Dom v6:**
    * `useNavigate` para navegação programática.
    * `Maps` para redirecionamento de bloqueio.
    * `Outlet` para layouts persistentes.
* **Context API:**
    * `AuthProvider` para encapsular a lógica de sessão.
    * `useAuth` (Custom Hook) para facilitar o consumo do contexto.
* **CSS Moderno:** Variáveis CSS e Flexbox para um layout responsivo e limpo.

## 📂 Estrutura do Projeto

* **`src/context/AuthContext.jsx`**: O "cérebro" da segurança. Contém o estado `isLoggedIn` e as funções `login()` e `logout()`.
* **`src/components/ProtectedRoute.jsx`**: O componente de segurança que envolve as rotas privadas. Se não estiver logado, ele aborta a renderização e redireciona.
* **`src/pages/Login.jsx`**: Formulário que interage com o contexto para autenticar o usuário.
* **`src/pages/Dashboard.jsx`**: Exemplo de página restrita.
