import React, { Component } from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
import asyncComponent from "./AsyncComponent";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";

import "../../util/mapExtension";

import * as appService from "../../services/appService";
import * as actions from "../../actions/actions";

const Dashboard = asyncComponent(() => import("../dashboard/Dashboard"));
const PageNotFound = asyncComponent(() => import("../view/PageNotFound"));
const Track = asyncComponent(() => import("../track/Track"));
const Trace = asyncComponent(() => import("../trace/Trace"));
const SibeBar = asyncComponent(() => import("../view/sidebar/Sidebar"));
const Reports = asyncComponent(() => import("../reports/Reports"));


@connect((store) => {
  return {
    ...store.notification
  };
})
@autobind
export default class Main extends Component {
  componentDidMount() {
    appService.getNotification().then(response => {

    }).catch(err => {
      this.props.dispatch(actions.setNotifications({
        sms1: "",
        sms2: "",
        email: ""
      }));
    })
  }
  render() {
    return (<div className="main-content">
      <SibeBar />
      <Switch>
        <Route exact path='/' component={Dashboard} />
        <Route path='/home' component={Dashboard} />
        <Route path='/reports' component={Reports} />
        <Route path='/track:id?' component={Track} />
        <Route path='/trace:id?' component={Trace} />
        <Route path='*' exact component={PageNotFound} />
      </Switch>
    </div>)
  }
}

