import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { CircularProgress } from 'material-ui';
import moment from "moment";

import Table from "../table/Table";
import Util from "../../util/appUtil";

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
      style:{
        height: "28vh"
      },
      filter: true,
      columns: [{
        Header: "Lattitude",
        accessor: "latitude",
        Cell: row => <a href={`${Util.getMapCrossLink(row.original.latitude,row.original.longitude)}`} target="_blank">{row.original.latitude}</a>
      }, {
        Header: "Longitude",
        accessor: "longitude",
        Cell: row => <a href={`${Util.getMapCrossLink(row.original.latitude,row.original.longitude)}`} target="_blank">{row.original.longitude}</a>
      },{
         Header: "Speed",
         minWidth: 40,
         accessor: "speed"
       },{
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
