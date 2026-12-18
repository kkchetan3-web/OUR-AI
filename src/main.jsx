import { createRoot } from 'react-dom/client'
// all fonts in one place — imported once for every mode (garden, reel, code)
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import '@fontsource/great-vibes/400.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/noto-sans-devanagari/400.css' // Konkani names on the flower cards
import '@fontsource/noto-sans-devanagari/600.css'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')).render(<App />)
