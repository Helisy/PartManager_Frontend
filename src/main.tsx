import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import './index.css'
import App from './App.tsx'
import { NotificationProvider } from './shared/components/NotificationProvider.tsx';
import { LoadingCoverProvider } from './shared/components/LoadingCoverProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LoadingCoverProvider>
      <NotificationProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </NotificationProvider>
    </LoadingCoverProvider>
  </StrictMode>,
)
