import React, { Component } from "react";
import { autobind } from 'core-decorators';
import moment from "moment";
import { CircularProgress } from 'material-ui';

import Table from "../table/Table";

import style from "./vehicles.less";

import * as appService from "../../services/appService";

/**
 * Class file for vehicles component
 * 
 * @export
 * @class Vehicles
 * @extends {Component}
 */
@autobind
export default class Vehicles extends Component {
  constructor(args) {
    super(args);
    this.state = {
      tableData: []
    };
  }
  componentDidMount() {
    appService.getVehicles().then(({ data }) => {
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
      data: this.state.tableData,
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
        Header: "Total Run Time (By 1 Day)",
        accessor: "run_time"
      }, {
        Header: "Total Hours Run ( By 1 Day)",
        accessor: "total_hours"
      }],
      defaultSorted: [{
        id: "vehicle_number",
        desc: false
      }]
    }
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