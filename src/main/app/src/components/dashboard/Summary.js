import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import classnames from "classnames";

import * as constants from "../../util/constants";
import style from "./dashboard.less";

import Table from "../table/Table";
import DetailsComponent from "./DetailsComponent";
import * as actions from "../../actions/actions";

/**
 * Summary class
 *
 * @export
 * @class Summary
 * @extends {Component}
 */
@connect((store) => {
  return {
    ...store.dashboard
  }
})
@autobind
export default class Summary extends Component {
  constructor(args) {
    super(args);
    this.state = {
      idleCount: 0,
      runningCount: 0,
      stopCount: 0,
      totalCount: 0,
      makerDetails: [],
      tableExpanded: {}
    };
  }

  componentDidMount() {
    this.updateCounts();
  }

  componentWillReceiveProps(nextProps) {
    this.updateCounts(nextProps);
  }


  updateCounts(props = this.props) {
    const { makerDetails } = props;
    this.setState({
      totalCount: makerDetails.length,
      idleCount: makerDetails.filter(item => item.engineStatus === constants.vehicleIdle).length,
      runningCount: makerDetails.filter(item => item.engineStatus === constants.vehicleRun).length,
      stopCount: makerDetails.filter(item => item.engineStatus === constants.vehicleOff).length,
      makerDetails
    });
  }

  onNumberClick(data) {
    this.props.dispatch(actions.showMarkerInfo(data));
  }

  getTableProps() {
    let engineStatus = this.state.makerDetails.map(item => item.engineStatus).filter((item, pos, arr) => {
      return arr.indexOf(item) === pos;
    });
    //Add default all
    engineStatus.push("all");
    return {
      data: this.state.makerDetails,
      filter: true,
      columns: [{
        Header: "Name",
        accessor: "vehicleNumber",
        Cell: row => (<a href="#" onClick={this.onNumberClick.bind(this, row.original)}>{row.original.vehicleNumber}</a>)
      }, {
        Header: "Last TrackTime",
        accessor: "lastTrackTime",
        /*Cell: row => {
          return <div className="status-clm">
            <i title={row.original.engineStatus} className={classnames("fa", "fa-circle", "vehicle-status", {
              "idle-count": constants.vehicleIdle == row.original.engineStatus,
              "running-count": constants.vehicleRun == row.original.engineStatus,
              "stop-count": constants.vehicleOff == row.original.engineStatus
            }
            )} />
          </div>;
        },
        Filter: ({ filter, onChange }) => {
          return (
            <select
              onChange={event => onChange(event.target.value)}
              style={{ width: "100%" }}
              value={filter ? filter.value : ""}
            >
              {engineStatus.map((item, index) => <option key={index}
                value={item === "all" ? "" : item}>{item}</option>)}
            </select>
          );
        }*/
      },
      /*({
        Header: "",
        accessor: "id",
        minWidth: 30,
        Cell: row => <i className="fa fa-location-arrow table-track" title="Track" onClick={this.props.onTrack.bind(this, { ...row.original })} />,
        filterable: false
      }*/],
      // SubComponent: row => <DetailsComponent data={row} onTrace={this.props.onTrace} />,
      defaultSorted: [{
        id: "vehicleNumber",
        desc: false
      }]
    };
  }

  filterMarker(status) {
    this.props.dispatch(actions.setDashboardFilter(status));
  }

  render() {
    const baseClass = ["dashboard-summary", style.summary].join(" ");
    return (
      <div className={baseClass}>
        <h5 className="summary-title">Personal Tracking Summary</h5>
        <div className="row title-count">
          {/* <div className={classnames("title-status-count", {
            "selected": this.props.markerFilter === constants.vehicleIdle
          })} onClick={this.filterMarker.bind(this, constants.vehicleIdle)}>
            <span className="count-label"><i className="fa fa-male" /> Idle</span>
            <div className="count idle-count">{this.state.idleCount}</div>
          </div>
          <div className={classnames("title-status-count", {
            "selected": this.props.markerFilter === constants.vehicleRun
          })} onClick={this.filterMarker.bind(this, constants.vehicleRun)}>
            <span className="count-label"><i className="fa fa-plane" /> Running</span>
            <div className="count running-count">{this.state.runningCount}</div>
          </div>
          <div className={classnames("title-status-count", {
            "selected": this.props.markerFilter === constants.vehicleOff
          })} onClick={this.filterMarker.bind(this, constants.vehicleOff)}>
            <span className="count-label"><i className="fa fa-stop-circle" /> Stop</span>
            <div className="count stop-count">{this.state.stopCount}</div>
          </div> */}
          <div className={classnames("title-status-count", {
            "selected": this.props.markerFilter === "all"
          })} onClick={this.filterMarker.bind(this, "all")}>
            <span className="count-label"><i className="fa fa-bookmark" /> Total</span>
            <div className="count total-count">{this.state.totalCount}</div>
          </div>
        </div>
        <div className="table-container">
          <h5 className="list-label">Name List</h5>
          <Table {...this.getTableProps()} />
        </div>
      </div>
    )
  }
}
