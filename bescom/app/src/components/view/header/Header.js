import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import {
  NavbarToggler,
  NavbarBrand,
  DropdownMenu,
  DropdownItem
} from 'reactstrap';
import { IconMenu, MenuItem, IconButton } from "material-ui";
import util from "../../../util/appUtil";
import styles from "./header.less";

import * as appService from "../../../services/appService";

/**
 * App header class
 * 
 * @class Header
 * @extends {Component}
 */
@autobind
class Header extends Component {

  constructor(args) {
    super(args);
    this.state = {
      isOpen: false
    };
  }
  sidebarToggle(e) {
    e.preventDefault();
    document.body.classList.toggle('sidebar-hidden');
  }

  sidebarMinimize(e) {
    e.preventDefault();
    document.body.classList.toggle('sidebar-minimized');
  }

  mobileSidebarToggle(e) {
    e.preventDefault();
    document.body.classList.toggle('sidebar-mobile-show');
  }

  asideToggle(e) {
    e.preventDefault();
    document.body.classList.toggle('aside-menu-hidden');
    this.setState({
      isOpen: !this.state.isOpen
    });
  }

  logout() {
    this.setState({
      isOpen: false
    });
    appService.logout().then(response => {
      window.location.href = location.origin + window.location.pathname.substr(0, window.location.pathname.lastIndexOf('/'));
    }).catch(error => {
      console.error("Error in log out applications::", error);
    });
  }

  render() {
    const baseClass = ["app-header", "navbar", styles.header].join(" ");
    return (
      <header className={baseClass}>
        <NavbarToggler className="d-lg-none" onClick={this.mobileSidebarToggle}>
          <span className="fa fa-bars menu-bars" />
        </NavbarToggler>
        <NavbarBrand href="./home" />
        <NavbarToggler className="d-md-down-none" onClick={this.sidebarToggle}>
          <span className="fa fa-bars menu-bars" />
        </NavbarToggler>
        <h4 className="app-title mr-auto">Vehicle Monitoring System</h4>
        <label className="app-user-name"> {util.getUsername()}</label>
        <IconMenu iconButtonElement={<i className="fa fa-user settings" />}>
          <MenuItem primaryText="About" className="app-info" leftIcon={<i className="fa fa-info" />} />
          <MenuItem className="log-out" primaryText="Logout" onClick={this.logout} leftIcon={<i className="fa fa-lock" />} />
        </IconMenu>
      </header>
    );
  }
}

export default withRouter(Header);
