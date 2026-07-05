import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ClerkProvider } from '@clerk/react'
import { DataProvider } from './context/DataContext.jsx';
import { CartProvider } from "./context/CartContext";
import {ToastContainer} from 'react-toastify'
import ScrollToTop from "react-scroll-to-top"

const publishableKey =
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={publishableKey}>
      <DataProvider>
        <CartProvider>
          <App />
          <ScrollToTop smooth style={{color:"white", backgroundColor:"#fa2d37",display:"flex", alignItems:"center", justifyContent:"center"}}/>
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />
        </CartProvider>
      </DataProvider>
    </ClerkProvider>
  </StrictMode>
)
