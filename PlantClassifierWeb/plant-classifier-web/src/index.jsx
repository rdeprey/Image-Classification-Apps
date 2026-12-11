import React from 'react';
import ReactDOM from 'react-dom';
import './index.scss';
import App from './App';
import { unregister } from './serviceWorker';

ReactDOM.render(<App />, document.getElementById('root'));

// Keep unregistering any service worker from an earlier deployment.
unregister();
