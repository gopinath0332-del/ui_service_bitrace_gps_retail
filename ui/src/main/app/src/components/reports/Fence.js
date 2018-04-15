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
export default class Fence extends Component {
  getTableProps() {
    return {
      data: this.props.data,
      filter: true,
      columns: [{
        Header: "Lattitude",
        accessor: "latitude"
      }, {
        Header: "Longitude",
        accessor: "longitude"
      }, {
        Header: "Radius",
        minWidth: 50,
        accessor: "radius"
      }, {
        Header: "Distance (m)",
        accessor: "distance",
        minWidth: 60,
      }, {
        Header: "Time",
        accessor: "recorded_at",
        Cell: row => <span title={moment(row.original.recorded_at).format("YYYY/MM/DD hh:mm:ss A")}>{moment(row.original.recorded_at).format("YYYY/MM/DD hh:mm:ss A")}</span>
      }],
      defaultSorted: [{
        id: "latitude",
        desc: false
      }]
    }
  }
  render() {
    return (
      <div className="geo-fence">
        <div className="title">Geo Fence</div>
        {this.props.showLoader && <span className="loader">
          <CircularProgress size={30}
            style={{ top: 5 }} />
        </span>}
        <Table {...this.getTableProps()} />
      </div>
    );
  }
}