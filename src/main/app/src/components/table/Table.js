import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import ReactTable from 'react-table';
import style from "./table.less";

import ContextBar from "./ContextBar";

/**
 * Hoc component for React-table
 *
 * @export
 * @class Table
 * @extends {Component}
 */
@autobind
export default class Table extends Component {
  constructor(args) {
    super(args);
    this.state = {
      expanded: {},
      filterable: false
    }
  }

  filterTable(filter, row, column) {
    const id = filter.pivotId || filter.id;
    return row[id] !== undefined ? String(row[id]).toLowerCase().indexOf(filter.value.toLowerCase()) >= 0 : true
  }

  getTableProps() {
    const defaultProps = {
      defaultFilterMethod: this.filterTable,
      minRows: 0,
      loadingText: "Loading data...",
      noDataText: "No Data Available.",
      defaultPageSize: 100
    };
    let props = {
      ...defaultProps,
      ...this.props,
      filterable: this.state.filterable,
      columns: this.props.columns.map(item=>{
        return{
          ...item,
          headerClassName: item.headerClassName ? `${item.headerClassName} col-head`: "col-head"
        };
      })
    };
    if (this.props.SubComponent) {
      let { SubComponent } = this.props;
      props = {
        ...props,
        expanded: this.state.expanded,
        onExpandedChange: (newExpanded, index, event) => {
          this.setState({
            expanded: { ...newExpanded }
          });
          this.props.onExpandedChange && this.props.onExpandedChange(newExpanded, index, event);
        }
      }
    }

    return props;
  }

  onFilterClick(){
    this.setState({
      filterable: !this.state.filterable
    });
  }

  render() {
    return (
      <div className={style.table}>
        <ContextBar onFilterClick={this.onFilterClick}
        count={this.props.data.length}
        filterable={this.props.filter} />
        <ReactTable className="-striped -highlight"
          {...this.getTableProps()} />
      </div>
    )
  }
}

Table.defaultProps = {
  filter: false,
  showPagination: false,
  resizable: false,
  data: [],
  columns: []
};
