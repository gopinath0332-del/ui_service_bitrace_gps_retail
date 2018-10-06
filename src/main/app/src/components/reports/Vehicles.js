import React, { Component } from "react";
import { autobind } from 'core-decorators';
import moment from "moment";
import { CircularProgress } from 'material-ui';

import Table from "../table/Table";
import Util from "../../util/appUtil";
import * as service from "../../services/reportService";

/**
 * Class file for vehicles component
 *
 * @export
 * @class Vehicles
 * @extends {Component}
 */
@autobind
export default class Vehicles extends Component {
  constructor(args) {
    super(args);
    this.state = {
      loader: false
    };
  }
  getTableProps() {
    return {
      data: this.props.data,
      style: {
        height: "28vh"
      },
      filter: true,
      export: true,
      onExport: this.onExport,
      exportLoader: this.state.loader,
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
        minWidth: 50,
        Cell: row => this.getTime(row)
      }, {
        Header: "Total Distance (Km)",
        accessor: "distance",
        minWidth: 70,
        Cell: row => <span>{parseFloat((row.original.distance / 1000)).toFixed(1)}</span>
      }],
      defaultSorted: [{
        id: "startTime",
        desc: false
      }]
    }
  }

  /**
   * Formatter method to get time
   * @param row
   * @returns {*}
   */
  getTime(row) {
    const seconds = parseFloat(row.original.hours);
    let timeStr = "0";
    if (seconds) {
      let hours = seconds / (60 * 60).toFixed(2);
      let minutes = 0;
      if (hours < 1) {
        minutes = (seconds / 60).toFixed(0);
        if (minutes == 0) {
          timeStr = "0";
        } else {
          timeStr = `${minutes} Mins`;
        }
      } else {
        hours = hours.toFixed(0);
        const remapSeconds = hours * 3600;
        const remainingSeconds = seconds - remapSeconds;
        minutes = (remainingSeconds / 60).toFixed(0);
        if (minutes < 0) {
          minutes = 0;
        }
        timeStr = `${hours}Hr ${minutes}Mins`;
      }
    }
    return <span>{timeStr}</span>;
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
    service.exportHistory({
      startDate,
      endDate,
      vehicleId
    }).then(({ data }) => {
      Util.exportFile(data, "VehicleHistory.pdf");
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
