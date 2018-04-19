import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import classNames from "classnames";
import { vehicleRun, vehicleIdle, vehicleOff } from "../../util/constants";
import { Button } from "react-bootstrap";

import style from "./maps.less";
/**
 * This class holds content for google map marker info
 *
 * @class InfoContent
 * @extends {Component}
 */
@autobind
class InfoContent extends Component {
  constructor(args) {
    super(args);
  }

  /**
   * Register all button events inside info content.
   * Registering events inside this same class does not work because class context is different
   *
   * @memberof InfoContent
   */
  registerButtonEvents() {
    const _self = this;
    const btn = document.getElementById("viewMoreBtn");
    if (btn) {
      btn.addEventListener("click", (evt) => {
        evt.preventDefault();
        evt.stopImmediatePropagation();
        _self.props.onViewMore && _self.props.onViewMore();
      })
    }
    if (this.props.showButtonOptions) {
      // track button event
      const trackBtn = document.getElementById("trackBtn");
      if (trackBtn) {
        trackBtn.addEventListener("click", function (evt) {
          evt.preventDefault();
          evt.stopImmediatePropagation();
          _self.props.onTrack && _self.props.onTrack({ ..._self.props.info.item });
        })
      }
      // trace button event
      const traceBtn = document.getElementById("traceBtn");
      if (traceBtn) {
        traceBtn.addEventListener("click", function (evt) {
          evt.preventDefault();
          evt.stopImmediatePropagation();
          _self.props.onTrace && _self.props.onTrace({ ..._self.props.info.item });
        })
      }
    }
  }

  render() {
    const { item } = this.props.info;
    const baseClass = ["col", "col-md-12", style.markerInfo].join(" ");
    setTimeout(() => this.registerButtonEvents(), 200);
    return (
      <Fragment>
        {
          (item && item.infoContent) ?
              <strong dangerouslySetInnerHTML={{__html: item.infoContent}}/> :
            <Fragment>
              {
                item &&
                <div className={baseClass}>
                  <div className="row">
                    <div className="col col-md-6 label">Vehicle Number :</div>
                    <div className="col col-md-6">{item.vehicleNumber}</div>
                  </div>
                  <div className="row">
                    <div className="col col-md-6 label">Driver Name :</div>
                    <div className="col col-md-6">{item.employeeName}</div>
                  </div>
                  <div className="row">
                    <div className="col col-md-6 label">Engine Status :</div>
                    <div className="col col-md-6"><i className={classNames("fa", "fa-circle", "engine-status", {
                      "engine-run": item.engineStatus === vehicleRun,
                      "engine-idle": item.engineStatus === vehicleIdle,
                      "engine-off": item.engineStatus === vehicleOff
                    })} />{item.engineStatus}</div>
                  </div>
                  {this.props.showMore &&
                    <Fragment>
                      <div className="row">
                        <div className="col col-md-6 label">Speed :</div>
                        <div className="col col-md-6">{`${item.speed} km`}</div>
                      </div>
                      <div className="row">
                        <div className="col col-md-6 label">Latitude :</div>
                        <div className="col col-md-6">{item.lat}</div>
                      </div>
                      <div className="row">
                        <div className="col col-md-6 label">Longitude :</div>
                        <div className="col col-md-6">{item.lng}</div>
                      </div>
                      <div className="row">
                        <div className="col col-md-6 label">Last Track Time :</div>
                        <div className="col col-md-6">{item.lastTrackTime}</div>
                      </div>
                    </Fragment>}
                  <div className="button-group row">
                    {
                      <Button bsStyle="link" id="viewMoreBtn">
                        {this.props.showMore ?
                          <Fragment> Show less </Fragment> :
                          <Fragment>View more</Fragment>}
                      </Button>
                    }
                    {this.props.showButtonOptions &&
                      <div className="col col-md-8 button-options">
                        <button className="btn btn-link" id="trackBtn">
                          <i className="fa fa-location-arrow info-icons"/>
                           Track
                        </button>
                        <button className="btn btn-link" id="traceBtn">
                          <i className="fa fa-map-signs info-icons"/>
                           Trace
                        </button>
                      </div>
                    }
                  </div>
                </div>
              }
            </Fragment>
        }
      </Fragment>
    )
  }
}


export default InfoContent;
