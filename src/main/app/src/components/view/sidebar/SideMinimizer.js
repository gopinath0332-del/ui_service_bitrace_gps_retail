import React, { Component } from 'react';

/**
 * Sidebar minimizer class
 * 
 * @class SidebarMinimizer
 * @extends {Component}
 */
class SidebarMinimizer extends Component {

  sidebarMinimize() {
    document.body.classList.toggle('sidebar-minimized');
  }

  brandMinimize() {
    document.body.classList.toggle('brand-minimized');
  }

  render() {
    return (
      <button className="sidebar-minimizer" type="button" onClick={(event) => {
        this.sidebarMinimize();
        this.brandMinimize()
      }} />
    )
  }
}

export default SidebarMinimizer;
