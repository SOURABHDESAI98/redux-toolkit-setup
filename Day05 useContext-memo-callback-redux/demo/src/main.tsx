import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import RouterComponent from './Router/Router.tsx'
import { Provider } from 'react-redux'
import store from './Redux/Store/Store.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
    <BrowserRouter>
      <RouterComponent />
      <App />
    </BrowserRouter>
    </Provider>
  </StrictMode>,
)
