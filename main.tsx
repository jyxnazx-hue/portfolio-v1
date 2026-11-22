import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/main.css';
import { SplitIndexView } from './views/SplitIndexView';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SplitIndexView />
  </StrictMode>
);