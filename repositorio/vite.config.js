import { defineConfig } from 'vite'; // Importa o helper para configurar o Vite com validação e autocomplete.
import react from '@vitejs/plugin-react'; // Adiciona ao Vite o suporte a JSX e recursos de desenvolvimento React.

// O plugin transforma JSX e melhora a experiência de desenvolvimento com React.
export default defineConfig({ plugins: [react()] });
