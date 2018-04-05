import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";


import Filter from "./Filter";

import style from "./reports.less";
import * as actions from "../../actions/actions";
import * as trackService from "../../services/trackService";

/**
 * Class file for report screen
 * 
 * @class Reports
 * @extends {Component}
 */
@connect((store) => {
   return {
      ...store.reports
   };
})
@autobind
class Reports extends Component {
   constructor(args) {
      super(args);
      this.state = {};
   }
   componentDidMount() {
      trackService.getVehicles().then(({ data }) => {
         this.props.dispatch(actions.setReportVehicles(data));
      }).catch(error => {
         console.error("Error in getting vehicle list:::", error);
      })
   }
   handleVehicleChange(event, index, value) {
      this.props.dispatch(actions.setReportVehicle(value));
   }
   render() {
      const baseClass = ["col", "col-md-12", "reports", style.reports].join(" ");
      return (<div className={baseClass}>
         <Filter selectedVehicle={this.props.selectedVehicle}
            handleVehicleChange={this.handleVehicleChange}
            vehicleList={this.props.vehicleList}
         />
         <div className="report-content">
         </div>
      </div>);
   }
}

export default withRouter(Reports);