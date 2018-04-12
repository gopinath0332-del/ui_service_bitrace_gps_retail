import React, { Component } from "react";
import { autobind } from 'core-decorators';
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
export default class Speed extends Component {
  getTableProps() {
    return {
      data: this.props.data,
      filter: true,
      columns: [{
        Header: "Location",
        accessor: "location"
      },{
        Header: "Time",
        accessor: "time"
      },{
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
      <div className="over-speed">
        <div className="title">Over Speed</div>
        {this.props.showLoader && <span className="loader">
          <CircularProgress size={30}
            style={{ top: 5 }} />
        </span>}
        <Table {...this.getTableProps()} />
      </div>
    );
  }
}