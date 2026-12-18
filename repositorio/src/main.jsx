import React from 'react'; // Importa React para compor a interface em componentes.
import { createRoot } from 'react-dom/client'; // Conecta o React ao elemento HTML #root.
import { BrowserRouter } from 'react-router-dom'; // Habilita navegação por URL sem recarga total.
import App from './App.jsx'; // Importa a estrutura de páginas do site.
import './styles.css'; // Carrega os estilos globais.

// createRoot inicia o aplicativo dentro da div #root declarada em index.html.
createRoot(document.getElementById('root')).render(
  // BrowserRouter mantém a URL sincronizada com a tela atual.
  <BrowserRouter>
    {/* App reúne o layout compartilhado e as páginas. */}
    <App />
  </BrowserRouter>,
);
