import React, { Component } from "react";
import { autobind } from 'core-decorators';
import moment from "moment";
import { CircularProgress } from 'material-ui';

import Table from "../table/Table";

/**
 * Class file for vehicles component
 * 
 * @export
 * @class Vehicles
 * @extends {Component}
 */
@autobind
export default class VehicleList extends Component {
  getTableProps() {
    return {
      data: this.props.data,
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
    console.log("loader::",this.props.showLoader);
    return (
      <div className="vehicles-list">
        <div className="title">Vehicles</div>
        {this.props.showLoader && <span className="loader">
          <CircularProgress size={30}
            style={{ top: 5 }} />
        </span>}
        <Table {...this.getTableProps()} />
      </div>
    );
  }
}