import React, { Component } from "react";
import { render } from "react-dom";
import { BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom'
import MuiThemeProvider from 'material-ui/styles/MuiThemeProvider';


import AppUtil from "./util/appUtil";
import Login from "./components/login/Login";
import App from "./app/app";

const appName = window.location.pathname.substr(0, window.location.pathname.lastIndexOf('/'));

class ProtectedRoute extends Component {
   render() {
      const { component: Component, ...props } = this.props
      return (
         <Route
            {...props}
            render={props => (
               AppUtil.isLogged() ?
                  <Component {...props} /> :
                  <Login />
            )}
         />
      )
   }
}

class AppRoutes extends Component {
   render() {
      return (
         <Router basename={appName}>
            <MuiThemeProvider>
               <Switch>
                  <ProtectedRoute path='*' exact component={App} />
               </Switch>
            </MuiThemeProvider>
         </Router>
      );
   }
}


render(<AppRoutes />, document.getElementById("content"));