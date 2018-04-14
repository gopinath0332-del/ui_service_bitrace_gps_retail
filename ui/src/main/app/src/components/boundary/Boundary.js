import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { Card, CardActions, CardHeader, CardText, Checkbox, TextField } from 'material-ui';

import style from "./boundary.less";

@autobind
class Boundary extends Component {
  constructor(args) {
    super(args);
    this.state = {
      enableSpeedAlert: false,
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
  render() {
    const baseClass = [style.boundary, "col col-md-12 container"].join(" ")
    return (
      <div className={baseClass}>
        <Card initiallyExpanded={true} className="cards">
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
          <CardHeader title="Geo Fence"/>
          <CardText expandable={true}>
            <Checkbox label="Enable Alert"
              checked={this.state.enableFenceAlert}
              onCheck={this.onFenceAlert} />
          </CardText>
        </Card>
      </div>
    )
  }
}

export default withRouter(Boundary);
