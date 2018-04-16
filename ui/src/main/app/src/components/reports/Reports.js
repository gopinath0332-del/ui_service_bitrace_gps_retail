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
import Fence from "./Fence";
import Speed from "./Speed";
import SOS from "./SOS";
import VehicleList from "./VehicleList";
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
  vehicleLoader = false;
  fenceLoader = false;
  overSpeedLoader = false;
  sosLoader = false;
  vehiclListLoader = true;
  constructor(args) {
    super(args);
    this.state = {
      vehiclesHistory: [],
      geoFence: [],
      overSpeed: [],
      sosAlerts: [],
      vehicleList: [],
      showLoader: false,
      startDate: null,
      endDate: null
    };
  }

  componentDidMount(){
    reportService.getVehicles().then(({ data }) => {
      this.vehiclListLoader =false;
      this.setState({
        vehicleList: data
      });
    }).catch(error => {
      console.log("Error in getting vehicles", error);
      this.vehiclListLoader = false;
      this.setState({
        vehicleList: []
      });
    });
  }

  handleVehicleChange(value) {
    this.props.dispatch(actions.setReportVehicle(value));
    setTimeout(() => this.updateReports(value), 200);
  }

  handleFilterChange({ startDate, endDate }) {
    this.props.dispatch(actions.setReportFilter({ startDate, endDate }));
    setTimeout(() => this.updateReports(), 200);
  }

  updateVehicleList(vehicles) {
    this.props.dispatch(actions.setReportVehicles(vehicles));
  }

  updateReports(vehicleId = this.props.selectedVehicle) {
    if (this.props.vehicleList.length === 0) {
      return;
    }
    if (!this.props.selectedVehicle) {
      return;
    }
    const { startDate, endDate } = this.props.filter;
    const vehicle = this.props.vehicleList.find(item => vehicleId == item.vehicle_id);
    const payload = { vehicleId: vehicle.vehicle_number, startDate, endDate };
    if (vehicleId) {
      this.vehicleLoader = true;
      this.fenceLoader = true;
      this.overSpeedLoader = true;
      this.sosLoader = true;
      // get vehicle running history
      reportService.getVehicleHistory(payload).then(({ data }) => {
        this.vehicleLoader = false;
        this.setState({
          vehiclesHistory: data
        });
      }).catch(error => {
        console.log("Error in getting vehicles history:::", error);
        this.vehicleLoader = false;
        this.setState({
          vehiclesHistory: []
        });
      });
      // get geofence data
      reportService.getGeoFence(payload).then(({ data }) => {
        this.fenceLoader = false;
        this.setState({
          geoFence: data
        });
      }).catch(error => {
        this.fenceLoader = false;
        this.setState({
          geoFence: []
        });
        console.log("Error in getting vehicles geoFence:::", error);
      });
      // get speed 
      reportService.getSpeed(payload).then(({ data }) => {
        this.overSpeedLoader = false;
        this.setState({
          overSpeed: data
        });
      }).catch(error => {
        console.log("Error in getting vehicles over speed history:::", error);
        this.overSpeedLoader = false;
        this.setState({
          overSpeed: []
        });
      });
      //get sos alerts data
      reportService.getSOSAlerts(payload).then(({ data }) => {
        this.sosLoader = false;
        this.setState({
          sosAlerts: data
        });
      }).catch(error => {
        console.log("Error in getting vehicles over speed history:::", error);
        this.sosLoader = false;
        this.setState({
          sosAlerts: []
        });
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
            <Fence showLoader={this.fenceLoader}
              data={this.state.geoFence} />
          </Paper>
          <Paper style={{ height: "100%", width: "100%", margin: 8 }}
            rounded
            zDepth={1} >
            <Speed showLoader={this.overSpeedLoader}
              data={this.state.overSpeed} />
          </Paper>
        </div>
        <div className="row-1">
          <Paper style={{ height: "100%", width: "100%", margin: 8 }}
            rounded
            zDepth={1} >
            <SOS showLoader={this.sosLoader}
              data={this.state.sosAlerts} />
          </Paper>
          <Paper style={{ height: "100%", width: "100%", margin: 8 }}
            rounded
            zDepth={1} >
            <Vehicles showLoader={this.vehicleLoader}
              data={this.state.vehiclesHistory} />
          </Paper>
        </div>
        <div className="row-2">
          <Paper style={{ height: "100%", width: "100%", margin: 8 }}
            rounded
            zDepth={1} >
            <VehicleList showLoader={this.vehiclListLoader}
              data={this.state.vehicleList} />
          </Paper>
        </div>
      </div>
    </div>);
  }
}

export default withRouter(Reports);