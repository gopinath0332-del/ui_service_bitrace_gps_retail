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
      data: this.props.data,
      filter: true,
      columns: [{
        Header: "Start Time",
        accessor: "start_time"
      }, {
        Header: "End Time",
        accessor: "end_time"
      }, {
        Header: "Total Hours",
        accessor: "total_hours"
      }, {
        Header: "Total Distance",
        accessor: "distance"
      }],
      defaultSorted: [{
        id: "start_time",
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