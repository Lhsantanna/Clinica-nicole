import { Route, Routes } from 'react-router-dom'; // Routes exibe a página correspondente ao endereço atual.
import SiteLayout from './components/SiteLayout.jsx'; // Estrutura compartilhada em todas as rotas.
import Home from './pages/Home.jsx'; // Página inicial.
import Treatments from './pages/Treatments.jsx'; // Lista organizada de atendimentos.
import About from './pages/About.jsx'; // Apresentação e formação.
import Contact from './pages/Contact.jsx'; // Contato e localização.
import Appointment from './pages/Appointment.jsx'; // Formulário que prepara uma solicitação para enviar pelo WhatsApp.
import Privacy from './pages/Privacy.jsx'; // Estrutura de privacidade.

// Rotas separadas deixam cada página independente e simples de estudar.
export default function App() {
  return <Routes><Route element={<SiteLayout />}><Route path="/" element={<Home />} /><Route path="/atendimentos" element={<Treatments />} /><Route path="/sobre" element={<About />} /><Route path="/contato" element={<Contact />} /><Route path="/agendamento" element={<Appointment />} /><Route path="/privacidade" element={<Privacy />} /><Route path="*" element={<Home />} /></Route></Routes>;
}
