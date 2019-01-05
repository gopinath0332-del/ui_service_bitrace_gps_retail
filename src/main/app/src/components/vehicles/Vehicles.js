import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { CircularProgress } from 'material-ui';

import Table from "../table/Table";

import style from "./vehicles.less";

import * as service from "../../services/vehicleService";

/**
 * Class file for vehicles component
 *
 * @export
 * @class Vehicles
 * @extends {Component}
 */
@autobind
class Vehicles extends Component {
  constructor(args) {
    super(args);
    this.state = {
      tableData: [],
      showLoader: false
    };
  }
  componentDidMount() {
    service.getVehicles().then(({ data }) => {
      this.setState({
        tableData: data
      });
    }).catch(e => {
      this.setState({
        tableData: []
      });
    });
  }
  getTableProps() {
    return {
      showLoader: this.state.showLoader,
      showToday: true,
      data: this.state.tableData,
      onDateChange: this.onDateChange,
      style: {
        height: "75vh"
      },
      filter: true,
      columns: [{
        Header: "Vehicle Number",
        accessor: "vehicle_number"
      }, {
        Header: " Vehicle Type",
        accessor: "vehicle_type"
      }, {
        Header: "Driver / Owner Name",
        accessor: "driver_name"
      }, {
        Header: "Total Run Time hr(s) (By 1 Day)",
        accessor: "hours",
        Cell: row => this.getTime(row)
      }, {
        Header: "Total Run ( By 1 Day)",
        accessor: "distance",
        Cell: row => <span>{parseFloat((row.original.distance/1000)).toFixed(1)} Km</span>
      }],
      defaultSorted: [{
        id: "vehicle_number",
        desc: false
      }],
      showDate : true
    };
  }

  /**
   *Method to get time in hours
   *
   * @param {*} row
   * @returns
   * @memberof Vehicles
   */
  getTime(row) {
    const seconds = parseFloat(row.original.hours);
    let timeStr = "0";
    if (seconds) {
      let hours = seconds / (60 * 60).toFixed(2);
      let minutes = 0;
      if (hours < 1) {
        minutes = (seconds / 60).toFixed(0);
        if (minutes == 0) {
          timeStr = "0";
        } else {
          timeStr = `0Hr ${minutes} Mins`;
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
  onDateChange(date){
    this.setState({
      showLoader: true
    },()=>{
      service.getVehicles(date).then(({ data }) => {
        this.setState({
          tableData: data,
          showLoader: false
        });
      }).catch(e => {
        this.setState({
          tableData: [],
          showLoader: false
        });
      });
    });

  }
  render() {
    const baseClass = ["col col-md-12", style.vehicles].join(" ");
    return (
      <div className={baseClass}>
      <h4>Vehicles</h4>
        <Table {...this.getTableProps()} />
      </div>
    );
  }
}

export default Vehicles;
