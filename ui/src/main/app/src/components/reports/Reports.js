import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";


import Filter from "./Filter";

import style from "./reports.less";
import * as actions from "../../actions/actions";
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
      this.state = {
         vehicles: [],
         showLoader: false
      };
   }
   handleVehicleChange(value) {
      this.props.dispatch(actions.setReportVehicle(value));
   }

   handleFilterChange({ startDate, endDate }) {
      this.props.dispatch(actions.setReportFilter({ startDate, endDate }));
   }

   updateVehicleList(vehicles) {
      this.props.dispatch(actions.setReportVehicles(vehicles));
   }

   render() {
      const baseClass = ["col", "col-md-12", "reports", style.reports].join(" ");
      return (<div className={baseClass}>
         <Filter showLoader={this.state.showLoader}
         selectedVehicle={this.props.selectedVehicle}
            handleFilterChange={this.handleFilterChange}
            handleVehicleChange={this.handleVehicleChange}
            updateVehicleList={this.updateVehicleList} />
         <div className="report-content">
         </div>
      </div>);
   }
}

export default withRouter(Reports);