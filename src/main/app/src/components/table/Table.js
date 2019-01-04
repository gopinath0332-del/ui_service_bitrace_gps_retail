import React, { Component, Fragment } from "react";
import ReactDOM from "react-dom";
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
class Table extends Component {
  constructor(args) {
    super(args);
    this.state = {
      expanded: {},
      filterable: false
    };
  }
  componentDidMount() {
    let thead = ReactDOM.findDOMNode(this.dataTableElement).getElementsByClassName("rt-thead")[0];
    let tbody = ReactDOM.findDOMNode(this.dataTableElement).getElementsByClassName("rt-tbody")[0];

    tbody.addEventListener("scroll", () => {
      thead.scrollLeft = tbody.scrollLeft;
    });
  }

  componentDidUpdate() {
    let thead = ReactDOM.findDOMNode(this.dataTableElement).getElementsByClassName("rt-thead")[0];
    let tbody = ReactDOM.findDOMNode(this.dataTableElement).getElementsByClassName("rt-tbody")[0];

    if (tbody.scrollHeight > tbody.clientHeight) {
      thead.classList.add("vertical-scrollbar-present");
    }
    else {
      thead.classList.remove("vertical-scrollbar-present");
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
      defaultPageSize: 1000,
      style: {
        minHeight: "80px"
      }
    };
    let props = {
      ...defaultProps,
      ...this.props,
      filterable: this.state.filterable,
      columns: this.props.columns.map(item => {
        return {
          ...item,
          headerClassName: item.headerClassName ? `${item.headerClassName} col-head` : "col-head"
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
          // setTimeout(() => {
          //   document.querySelectorAll(".row-detail").forEach(node=>{
          //     if(Object.keys(newExpanded[index[0]]).length === 0){
          //       node.parentNode.classList.add("row-expanded");
          //     }else{
          //       node.parentNode.classList.remove("row-expanded");
          //     }
          //   });
          // }, 100);
          this.props.onExpandedChange && this.props.onExpandedChange(newExpanded, index, event);
        }
      };
    }
    return props;
  }

  onFilterClick() {
    this.setState({
      filterable: !this.state.filterable
    });
  }

  render() {
    return (
      <div className={style.table}>
        <ContextBar onFilterClick={this.onFilterClick}
          count={this.props.data.length}
          filterable={this.props.filter}
          {...this.props}/>
        <ReactTable className="-striped -highlight"
          ref={(element) => { this.dataTableElement = element; }}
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

export default Table;
