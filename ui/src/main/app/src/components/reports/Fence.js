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
        Header: "Location",
        accessor: "location"
      },{
        Header: "Time",
        accessor: "time"
      }],
      defaultSorted: [{
        id: "vehicle_number",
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