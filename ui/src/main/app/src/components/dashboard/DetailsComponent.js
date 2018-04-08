import React, {Component} from "react";
import {autobind} from 'core-decorators';

/**
 * Dashboard Table inline component 
 * 
 * @export
 * @class DetailsComponent
 * @extends {Component}
 */
@autobind
export default class DetailsComponent extends Component {
  render() {
    const {original} = this.props.data;
    return (<div className="row-detail">
      <div className="row">
        <div className="col col-md-6 label">Driver Name</div>
        <div className="col col-md-6 label">Current Speed</div>
      </div>
      <div className="row">
        <div className="col col-md-6 values">{original.employeeName}</div>
        <div className="col col-md-6 values">{`${original.speed} km`}</div>
      </div>
      <div className="row">
        <div className="col col-md-6 label">Last Location</div>
        <div className="col col-md-6 label">Last Response</div>
      </div>
      <div className="row">
        <div className="col col-md-6 values">{original.lastLocation ? original.lastLocation : "---"}</div>
        <div className="col col-md-6 values">{original.lastTrackTime ? original.lastTrackTime : "---"}</div>
      </div>
      <div className="row">
        <div className="col col-md-6 label">Total Run Time</div>
        <div className="col col-md-6 label">Total Distance</div>
      </div>
      <div className="row">
        <div className="col col-md-6 values">{original.totalRunTime ? `${original.totalRunTime} hr(s)` : "2 hrs"}</div>
        <div className="col col-md-6 values">{original.todayRun ? `${original.lastTrackTime} km` : "50 kms"}</div>
      </div>
      <div className="row">
        <button className="btn btn-link" onClick={this.props.onTrace.bind(this, this.props.data.original)}>
          <i className="fa fa-map-signs"/> Trace
        </button>
      </div>
    </div>);
  }
}
