import React, { Component } from "react";
import { autobind } from 'core-decorators';
import classname from "classnames";
import * as constants from "../../util/constants";

import * as dashboardService from "../../services/dashboardService";

/**
 * Dashboard Table inline component
 *
 * @export
 * @class DetailsComponent
 * @extends {Component}
 */
@autobind
export default class DetailsComponent extends Component {
  constructor(args) {
    super(args);
    this.state = {
      msg: "",
      status: "success",
      totalRunTime: 0,
      totalRunDistance: 0
    };
  }
  componentWillMount() {
    const { original } = this.props.data;
    // get run time
    dashboardService.getVehicleRunTime(original.vehicleNumber).then(({ data }) => {
      this.setState({
        totalRunTime: data.hours
      });
    }).catch(error => {
      this.setState({
        totalRunTime: 0
      });
    });
    // get run distance
    dashboardService.getVehicleRunDistance(original.vehicleNumber).then(({ data }) => {
      this.setState({
        totalRunDistance: data.distance
      });
    }).catch(error => {
      this.setState({
        totalRunDistance: 0
      });
    });
  }
  onStopVehicle() {
    const { original } = this.props.data;
    dashboardService.stopVehicle(original.vehicleNumber).then(response => {
      this.setState({
        msg: "Vehicle stopped successfully",
        status: "success"
      });
    }).catch(error => {
      this.setState({
        msg: error.response.data.errorDesc,
        status: "warning"
      });
    });
  }

  onStartVehicle(){
    const { original } = this.props.data;
    dashboardService.startVehicle(original.vehicleNumber).then(response => {
      this.setState({
        msg: "Vehicle started successfully",
        status: "success"
      });
    }).catch(error => {
      this.setState({
        // msg: error.response.data.errorDesc, //TODO: Enable error message once api is ready
        msg: "Failed to start vehicle",
        status: "warning"
      });
    });
  }
  /**
   * Method to get hours
   *
   * @param {*} hours
   * @returns
   * @memberof DetailsComponent
   */
  getTime(hours) {
    const seconds = parseFloat(hours);
    let timeStr = "0";
    if (seconds) {
      let hours = seconds / (60 * 60).toFixed(2);
      let minutes = 0;
      if (hours < 1) {
        minutes = (seconds / 60).toFixed(0);
        if (minutes == 0) {
          timeStr = "0";
        } else {
          timeStr = `${minutes} Mins`;
        }
      } else {
        hours = hours.toFixed(0);
        const remapSeconds = hours * 3600;
        const remainingSeconds = seconds - remapSeconds;
        minutes = (remainingSeconds / 60).toFixed(0);
        if (minutes < 0) {
          minutes = 0;
        }
        timeStr = `${hours}Hr ${minutes}Mins`;
      }
    }
    return <span>{timeStr}</span>;
  }
  render() {
    const { original } = this.props.data;
    return (<div className="row-detail">
      <div className="row">
        <div className="col col-md-6 label">Driver Name</div>
        <div className="col col-md-6 label">Current Speed</div>
      </div>
      <div className="row">
        <div className="col col-md-6 values">{original.employeeName}</div>
        <div className="col col-md-6 values">{`${original.speed} km`}</div>
      </div>
      <div className="row">
        <div className="col col-md-6 label">Last Location</div>
        <div className="col col-md-6 label">Last Response</div>
      </div>
      <div className="row">
        <div className="col col-md-6 values">{original.lastLocation ? original.lastLocation : "---"}</div>
        <div className="col col-md-6 values">{original.lastTrackTime ? original.lastTrackTime : "---"}</div>
      </div>
      <div className="row">
        <div className="col col-md-6 label">Total Run Time</div>
        <div className="col col-md-6 label">Total Distance</div>
      </div>
      <div className="row">
        <div className="col col-md-6 values">{this.state.totalRunTime ? `${this.getTime(this.state.totalRunTime)}` : "---"}</div>
        <div className="col col-md-6 values">{this.state.totalRunDistance ? `${parseFloat(this.state.totalRunDistance / 1000).toFixed(1)} km(s)` : "---"}</div>
      </div>
      <div className="row">
        <button className="btn btn-link" onClick={this.props.onTrace.bind(this, this.props.data.original)}>
          <i className="fa fa-map-signs" /> Trace
        </button>
        {
          this.props.data.original.engineStatus != constants.vehicleOff &&
          <button className="btn btn-link stop-vehicle" onClick={this.onStopVehicle}>
            <i className="fa fa-stop" /> Stop Vehicle
        </button>
        }
        {
          this.props.data.original.engineStatus == constants.vehicleOff &&
          <button className="btn btn-link start-vehicle" onClick={this.onStartVehicle}>
            <i className="fa fa-play" /> Start Vehicle
        </button>
        }
      </div>
      {
        this.state.msg && <div className="row">
          <div className={classname("status-msg", {
            "text-success": this.state.status == "success",
            "text-danger": this.state.status == "warning"
          })}>{this.state.msg}</div>
        </div>
      }
    </div>);
  }
}
