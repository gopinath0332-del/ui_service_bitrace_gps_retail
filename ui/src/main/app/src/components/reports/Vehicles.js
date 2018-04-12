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
export default class Vehicles extends Component {
  getTableProps() {
    return {
      data: this.props.vehicles,
      filter: true,
      columns: [{
        Header: "Vehicle Number",
        accessor: "vehicle_number"
      }, {
        Header: "Driver Name",
        accessor: "driver_name"
      }, {
        Header: "Vehicle Type",
        accessor: "vechicle_type"
      }, {
        Header: "Max. Speed",
        accessor: "max_speed"
      }, {
        Header: "Latitude",
        accessor: "latitude"
      }, {
        Header: "Longitude",
        accessor: "longitude"
      }, {
        Header: "Last Rec. Time",
        accessor: "recorded_at",
        Cell: row => (<span>{moment(row.original.recorded_at).format("YYYY/MM/DD hh:mm:ss A")}</span>)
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