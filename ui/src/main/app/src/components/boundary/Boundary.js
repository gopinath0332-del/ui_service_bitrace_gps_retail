import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { Card, CardActions, CardHeader, CardText, Checkbox, TextField } from 'material-ui';

import MapContainer from "../maps/MapContainer";

import style from "./boundary.less";

@autobind
class Boundary extends Component {
  constructor(args) {
    super(args);
    this.state = {
      enableSpeedAlert: false,
      isSpeedExpanded: false,
      enableFenceAlert: false,
      speedLimit: 0
    };
  }
  onSpeedAlert() {
    this.setState({
      enableSpeedAlert: !this.state.enableSpeedAlert
    });
  }
  onFenceAlert() {
    this.setState({
      enableFenceAlert: !this.state.enableFenceAlert
    });
  }
  onSpeedChange(evt, speedLimit) {
    this.setState({ speedLimit });
  }
  onExpandChange(isSpeedExpanded) {
    this.setState({ isSpeedExpanded });
  }
  render() {
    const baseClass = [style.boundary, "col col-md-12 container"].join(" ")
    return (
      <div className={baseClass}>
        <Card initiallyExpanded={false}
          className="cards"
          onExpandChange={this.onExpandChange}>
          <CardHeader
            title="Speed Settings"
            actAsExpander={true}
            showExpandableButton={true} />
          <CardText expandable={true}>
            <Checkbox label="Enable Alert"
              checked={this.state.enableSpeedAlert}
              onCheck={this.onSpeedAlert} />
            <TextField floatingLabelText="Speed Limit"
              value={this.state.speedLimit}
              style={{ width: 100 }}
              onChange={this.onSpeedChange} />
            <span>Km</span>
          </CardText>
        </Card>
        <Card initiallyExpanded={true} className="cards">
          <CardHeader title="Geo Fence" />
          <CardText expandable={true}>
            <Checkbox label="Enable Alert"
              checked={this.state.enableFenceAlert}
              onCheck={this.onFenceAlert} />
            <div className="map-container"
              style={{
                height: this.state.isSpeedExpanded ? "40vh" : "60vh"
              }}>
              <MapContainer ref={t => this.mapContainer = t} />
            </div>
          </CardText>
        </Card>
      </div>
    )
  }
}

export default withRouter(Boundary);
