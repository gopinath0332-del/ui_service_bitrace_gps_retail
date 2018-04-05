import React, { Component } from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
import asyncComponent from "./AsyncComponent";

import "../../util/mapExtension";

const Dashboard = asyncComponent(() => import("../dashboard/Dashboard"));
const PageNotFound = asyncComponent(() => import("../view/PageNotFound"));
const Track = asyncComponent(() => import("../track/Track"));
const Trace = asyncComponent(() => import("../trace/Trace"));
const SibeBar = asyncComponent(() => import("../view/sidebar/Sidebar"));
const Reports = asyncComponent(() => import("../reports/reports"));


const Main = () => (
  <div className="main-content">
    <SibeBar />
    <Switch>
      <Route exact path='/' component={Dashboard} />
      <Route path='/home' component={Dashboard} />
      <Route path='/reports' component={Reports} />
      <Route path='/track:id?' component={Track} />
      <Route path='/trace:id?' component={Trace} />
      <Route path='*' exact component={PageNotFound} />
    </Switch>
  </div>
);

export default Main;
