import React, { Component } from "react";
import { autobind } from 'core-decorators';
import moment from "moment";
import { CircularProgress } from 'material-ui';

import Util from "../../util/appUtil";
import Table from "../table/Table";
import * as service from "../../services/reportService";

/**
 * Class file for vehicles component
 *
 * @export
 * @class Vehicles
 * @extends {Component}
 */
@autobind
export default class SOS extends Component {
  constructor(args) {
    super(args);
    this.state = {
      loader: false
    };
  }
  getTableProps() {
    return {
      data: this.props.data,
      export: true,
      onExport: this.onExport,
      exportLoader: this.state.loader,
      style: {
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
  onExport() {
    const {
      startDate,
      endDate,
      vehicleId
    } = this.props.filter;
    this.setState({
      loader: true
    });
    service.exportSOS({
      startDate,
      endDate,
      vehicleId
    }).then(({ data }) => {
      Util.exportFile(data, "SOS.pdf");
      this.setState({
        loader: false
      });
    }).catch(error => {
      console.error("Error in exporting speed ", error);
      this.setState({
        loader: false
      });
    });

  }
  render() {
    return (
      <div className="geo-fence">
        <div className="title">SOS Alert</div>
        {this.props.showLoader && <span className="loader">
          <CircularProgress size={30}
            style={{ top: 5 }} />
        </span>}
        <Table {...this.getTableProps()} />
      </div>
    );
  }
}
