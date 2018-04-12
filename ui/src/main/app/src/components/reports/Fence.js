import React, { Component } from "react";
import { autobind } from 'core-decorators';
import moment from "moment";

import Table from "../table/Table";

/**
 * Class file for vehicles component
 * 
 * @export
 * @class Vehicles
 * @extends {Component}
 */
@autobind
export default class Fence extends Component {
  getTableProps() {
    return {
      data: this.props.vehicles,
      filter: true,
      columns: [{
        Header: "Vehicle Number",
        accessor: "vehicle_number"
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
        Vehicles component
      <Table {...this.getTableProps()} />
      </div>
    );
  }
}