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
      style: {
        height: "28vh"
      },
      filter: true,
      columns: [{
        Header: "Start Time",
        accessor: "startTime",
        Cell: row => <span>{moment(row.original.startTime).format("YYYY/MM/DD hh:mm:ss A")}</span>
      }, {
        Header: "End Time",
        accessor: "endTime",
        minWidth: 80,
        Cell: row => <span>{moment(row.original.endTime).format("YYYY/MM/DD hh:mm:ss A")}</span>
      }, {
        Header: "Total Hours",
        accessor: "hours",
        minWidth: 40,
        Cell: row => <span>{parseFloat((row.original.hours/(60*60))).toFixed(2)}</span>
      }, {
        Header: "Total Distance (Km)",
        accessor: "distance",
        minWidth: 70,
        Cell: row => <span>{parseFloat((row.original.distance/1000)).toFixed(1)}</span>
      }],
      defaultSorted: [{
        id: "startTime",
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
