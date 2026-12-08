@'
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Amplify } from 'aws-amplify';
import './index.css';
import App from './App.jsx';

const outputs = import.meta.glob('../amplify_outputs.json', { eager: true });
const config = outputs['../amplify_outputs.json']?.default;
if (config) {
  Amplify.configure(config);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App isCloudConnected={Boolean(config)} />
  </StrictMode>
);
'@ | Set-Content -Path "src\main.jsx" -Encoding UTF8