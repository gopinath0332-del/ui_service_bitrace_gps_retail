import React,{Component} from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';

import style from "./boundary.less";

 @autobind
class Boundary extends Component{
   render(){
      return(
         <div>Boundary</div>
      )
   }
}

export default withRouter(Boundary);
