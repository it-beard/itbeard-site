import { createRoot } from 'react-dom/client'
import App from './App'
import { consent } from './lib/consent'
import './styles/main.css'

createRoot(document.getElementById('app')).render(<App />)
// visit statistics: at once, after a question, or not at all — see src/lib/consent.js
consent.start()
