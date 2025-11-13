import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import '../node_modules/bootstrap/dist/css/bootstrap.css';
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css';  
import reportWebVitals from './reportWebVitals';
import ContextDemo from './components/ContextDemo';
import UserLogin from './components/UserLogin';
import {CookiesProvider} from 'react-cookie';
import ReducerDemo from './components/ReducerDemo';





const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
          <ReducerDemo/>
  </React.StrictMode> 
);

reportWebVitals();
  