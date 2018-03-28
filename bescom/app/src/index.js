import React, {Component} from "react";
import {render} from "react-dom";
import {BrowserRouter as Router} from 'react-router-dom'
import MuiThemeProvider from 'material-ui/styles/MuiThemeProvider';

import App from "./app/app";

const appName = window.location.pathname.substr(0, window.location.pathname.lastIndexOf('/'));
render((
  <Router basename={appName}>
    <MuiThemeProvider>
      <App/>
    </MuiThemeProvider>
  </Router>
), document.getElementById('content'));
