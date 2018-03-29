import React, {Component} from 'react';
import {Switch, Route, Redirect} from 'react-router-dom';

import Dashboard from "../dashboard/Dashboard";
import PageNotFound from "../view/PageNotFound";
import Track from "../track/Track";
import Trace from "../trace/Trace";
import SibeBar from "../view/sidebar/Sidebar";
import "../../util/mapExtension";

const Main = () => (
  <div className="main-content">
    <SibeBar/>
    <Switch>
      <Route exact path='/' component={Dashboard}/>
      <Route path='/home' component={Dashboard}/>
      <Route path='/track:id?' component={Track}/>
      <Route path='/trace:id?' component={Trace}/>
      <Route path='*' exact component={PageNotFound}/>
    </Switch>
  </div>
);

export default Main;
