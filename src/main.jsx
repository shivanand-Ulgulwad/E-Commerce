import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './Store/Store.js'
import ProductsComponent from './Products.jsx'
import Header from './Header.jsx'
import { BrowserRouter } from 'react-router-dom'


createRoot(document.getElementById('root')).render(
 
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
  
   
    </Provider>

)
