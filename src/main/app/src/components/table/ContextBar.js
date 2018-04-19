import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import classnames from "classnames";

@autobind
export default class ContextBar extends Component {
  constructor(args) {
    super(args);
    this.state = {
      filterSelected: false
    };
  }
  filterClick() {
    this.setState({
      filterSelected: !this.state.filterSelected
    });
    this.props.onFilterClick && this.props.onFilterClick();
  }

  render() {
    return (
      <div className="table-context-bar">
        <span className="count-label" >Total: {this.props.count}</span>
        <div className="bar-right">
          {this.props.filterable &&
            <i className={classnames("fa fa-filter table-filter", {
              "selected": this.state.filterSelected === true
            })}
              onClick={this.filterClick}
            />
          }
        </div>
      </div>
    )
  }
}
