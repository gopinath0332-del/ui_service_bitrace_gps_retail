import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";



import style from "./reports.less";
/**
 * 
 * 
 * @class Reports
 * @extends {Component}
 */
@connect((store) => {
   return {
      ...store.dashboard
   }
})
@autobind
class Reports extends Component {
   render() {
      const baseClass = ["col", "col-md-12", "dashboard", style.reports].join(" ");
      return (<div className={baseClass}>Reports pge</div>);
   }
}

export default withRouter(Reports);