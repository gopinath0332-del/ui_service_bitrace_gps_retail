import React from "react";
import { Provider } from "react-redux";

import Header from "../components/view/header/Header";
import Main from "../components/view/Main";

import 'react-table/react-table.css';
import style from "./app.less";

import store from "./store";


// register body click event to handle all the misc operations

document.body.addEventListener("click", (e) => {
  // hide side bar on anywhere click, other than sidebar minimizer
  if (e.target.className.indexOf("sidebar-minimizer") < 0)
    document.body.classList.add('sidebar-hidden');
});

/**
 *  Main entry file for App
*/
const App = () => (
  <Provider store={store}>
    <div className={style.app}>
      <Header />
      <Main />
    </div>
  </Provider>
);

export default App;
