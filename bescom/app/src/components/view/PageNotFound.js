import React, {Component} from "react";
import {Button} from "react-bootstrap";
import {autobind} from 'core-decorators';
import {withRouter} from "react-router-dom";
/**
 * 404 - Page class
 * 
 * @class NotFound
 * @extends {Component}
 */
@autobind
class NotFound extends Component {
  redirectHome() {
    this.props.history.push("/home");
  }

  render() {
    const style = {
      template: {
        padding: "20vh 15px",
        textAlign: "center",
        width: "100%"
      }
    };
    return (
      <div className="container">
        <div className="row">
          <div className="error-template" style={style.template}>
            <h1>Oops!</h1>
            <h2>404 Page Not Found</h2>
            <div>
              Sorry, an error has occurred, Requested page not found!
            </div>
            <Button bsStyle="primary"
                    onClick={this.redirectHome}>Return Home</Button>
          </div>
        </div>
      </div>
    )
  }
}

export default withRouter(NotFound);
