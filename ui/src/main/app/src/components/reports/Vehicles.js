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
export default class Vehicles extends Component {
  getTableProps() {
    return {
      data: [],
      filter: true,
      columns: [{
        Header: "Start Time",
        accessor: "start_time"
      }, {
        Header: "Start Locatoin",
        accessor: "start_location"
      }, {
        Header: "Vehicle Type",
        accessor: "vechicle_type"
      }, {
        Header: "Speed",
        accessor: "speed"
      }],
      defaultSorted: [{
        id: "vehicle_number",
        desc: false
      }]
    }
  }
  render() {
    return (
      <div className="vehicles-list">
        <div className="title">Vehicle Running History</div>
        {this.props.showLoader && <span className="loader">
          <CircularProgress size={30}
            style={{ top: 5 }} />
        </span>}
        <Table {...this.getTableProps()} />
      </div>
    );
  }
}