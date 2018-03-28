import React, { Component, Fragment } from "react";
import { render } from "react-dom";
import { autobind } from 'core-decorators';
import { TextField, Paper } from "material-ui";
import { Alert } from "react-bootstrap";

import MuiThemeProvider from 'material-ui/styles/MuiThemeProvider';

import { validationError } from "../../util/messages";
import AppUtil from "../../util/appUtil";

import ForgetPassword from "./ForgetPassword";
import { login } from "./loginService";

/**
 * Login class
 * 
 * @class Login
 * @extends {Component}
 */
@autobind
class Login extends Component {
  constructor(args) {
    super(args);
    this.state = {
      name: "",
      password: "",
      nameValidation: "",
      passwordValidation: "",
      view: "login",
      loginStatus: "",
      loginMsg: ""
    };
  }
  validateForm() {
    let status = true;
    const specialChars = /^[A-Za-z\d\s]+$/;
    // validate username
    if (!this.state.name) {
      this.setState({ nameValidation: validationError });
      status = false;
    } else if (this.state.name.length < 3 || this.state.name.length > 40) {
      this.setState({ nameValidation: "Username length should be 3 - 40 characters" });
      status = false;
    } else if (!specialChars.test(this.state.username)) {
      this.setState({ nameValidation: "Special characters not allowed in Username" });
      status = false;
    }
    //vaidate password
    if (!this.state.password) {
      status = false;
      this.setState({ passwordValidation: validationError });
    } else if (this.state.password.length < 5 || this.state.password.length > 30) {
      status = false;
      this.setState({ passwordValidation: "Password length should be 5 - 30 characters" });
    }
    return status;
  }
  /**
   * Method to login authentication rest call
   */
  login() {
    // this.props.history.push("/dashboard");
    const { name, password } = this.state;
    if (this.validateForm()) {
      login({
        username: name,
        password
      }).then(({ data }) => {
        /*const [status = false, userType] = data.split(",");
        if (status) {*/
        AppUtil.setUsername(name, "admin");
        this.setState({
          loginMsg: "Login Successful !!!",
          loginStatus: "success"
        }, () => {
          window.location.href = window.location.href + "home";
          // window.location.reload();
        });

        // window.location.reload();
        /*} else {
          this.setState({
            loginMsg: "Login Failed",
            loginStatus: "warning"
          });
        }*/
      }).catch(error => {
        this.setState({
          loginMsg: "Login Failed",
          loginStatus: "warning"
        });
      });
    }
  }

  setUsername(evt, name) {
    this.setState({
      name,
      nameValidation: name ? "" : validationError
    });
  }

  setPassword(evt, password) {
    this.setState({
      password,
      passwordValidation: password ? "" : validationError
    })
  }

  backToLogin() {
    this.setState({
      view: "login"
    });
  }

  render() {
    const style = {
      paperStyle: {
        height: "auto",
        width: "30vw",
        marginLeft: "28vw",
        marginTop: "15vh",
        padding: "1rem",
        minWidth: "400px",
        minHeight: "390px"
      },
      logBtn: {
        textAlign: "center"
      },
      resetPass: {
        textAlign: "right",
      },
      resetBtn:{
        fontSize: "12px",
        paddingTop: "1rem"
      }
    };
    return (
      <MuiThemeProvider>
        <Paper zDepth={5} style={style.paperStyle}>
          <div className="wrapper">
            <div className="form-signin">
              <h4 className="form-signin-heading">Vehicle Monitoring System</h4>
              {this.state.view === "login" ?
                <Fragment>
                  {/*TODO: Audo dismisss alert*/}
                  {this.state.loginStatus && <Alert bsStyle={this.state.loginStatus}>{this.state.loginMsg}</Alert>}
                  <TextField
                    floatingLabelText="Username"
                    fullWidth
                    onChange={this.setUsername}
                    errorText={this.state.nameValidation}
                  />
                  <TextField
                    floatingLabelText="Password"
                    fullWidth
                    onChange={this.setPassword}
                    type="password"
                    errorText={this.state.passwordValidation}
                  />
                  <div className="login-buttons">
                    <div style={style.logBtn}>
                      <button className="btn btn-primary" onClick={this.login}>Login</button>
                    </div>
                    <div style={style.resetPass}>
                      <button style={style.resetBtn} className="btn btn-link" onClick={t => this.setState({ view: "forgetPassword" })}>Reset
                          Password
                    </button>
                    </div>
                  </div>
                </Fragment>
                : <ForgetPassword backToLogin={this.backToLogin} />
              }
            </div>
          </div>
        </Paper>
      </MuiThemeProvider>
    )
  }
}

render((<Login />), document.getElementById("login"));
