import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';

// Theme configuration
const themeConfig = {
      palette: {
            mode: 'dark',
            primary: {
                  main: '#00e5ff',
                  light: '#69f0ff',
                  dark: '#00b2cc'
            },
            secondary: {
                  main: '#ff4081',
                  light: '#ff79b0',
                  dark: '#c60055'
            },
            background: {
                  default: '#0a0a0a',
                  paper: '#1a1a1a'
            },
            text: {
                  primary: '#ffffff',
                  secondary: '#b0b0b0'
            }
      },
      typography: {
            fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
            h1: {
                  fontWeight: 700,
                  fontSize: '2.5rem'
            },
            h2: {
                  fontWeight: 600,
                  fontSize: '2rem'
            },
            h3: {
                  fontWeight: 600,
                  fontSize: '1.5rem'
            }
      }
};

createRoot(document.getElementById('root')).render(
      <StrictMode>
            <ThemeProvider theme={createTheme(themeConfig)} >
                  <CssBaseline />
                  <App />
            </ThemeProvider>
      </StrictMode>,
)
