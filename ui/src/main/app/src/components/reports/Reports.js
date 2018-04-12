import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import { Paper } from "material-ui";

import Filter from "./Filter";

import style from "./reports.less";
import * as actions from "../../actions/actions";

import * as reportService from "../../services/reportService";

import Vehicles from "./Vehicles";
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
      vehiclesHistory: [],
      geoFence: [],
      overSpeed: [],
      showLoader: false,
      startDate: null,
      endDate: null
    };
  }
  componentDidUpdate() {
    this.updateReports();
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

  updateReports(vehicleId = this.props.selectedVehicle) {
    const { startDate, endDate } = this.props.filter;
    const payload = { vehicleId, startDate, endDate };
    if (vehicleId) {
      reportService.getVehicleHistory(payload).then(({ data }) => {
        this.setState({
          vehiclesHistory: data
        });
      }).catch(error => {
        console.log("Error in getting vehicles history:::", error);
      });
      reportService.getGeoFence(payload).then(({ data }) => {
        this.setState({
          geoFence: data
        });
      }).catch(error => {
        console.log("Error in getting vehicles geoFence:::", error);
      });
      reportService.getSpeed(payload).then(({ data }) => {
        this.setState({
          overSpeed: data
        });
      }).catch(error => {
        console.log("Error in getting vehicles over speed history:::", error);
      });
    }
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
        <div className="row-1">
          <Paper style={{ height: "100%", width: "100%", margin: 8 }}
            rounded
            zDepth={1} >
            <h3>Geo Fence</h3>
          </Paper>
          <Paper style={{ height: "100%", width: "100%", margin: 8 }}
            rounded
            zDepth={1} >
            <h3>Over Speed</h3>
          </Paper>
        </div>
        <div className="row-2">
          <Paper style={{ height: "100%", width: "100%", margin: 8 }}
            rounded
            zDepth={1} >
            <Vehicles vehicles={this.state.vehiclesHistory} />
          </Paper>
        </div>
      </div>
    </div>);
  }
}

export default withRouter(Reports);