import React, { Component } from "react";
import Navigation from "./components/Navigation";
import { Button } from "react-bootstrap";
import Pfp from "./components/Pfp";

export default class App extends Component {
  // state init
  constructor(props) {
    super(props);
    this.state = {
      show: false,
    };
  }

  // toggle show
  toggle = () => {
    this.setState({ show: !this.state.show });
  };

  render() {

    return (
      <div>
        <Navigation />
        <Button variant="outline-dark" onClick={this.toggle} className=" d-block mx-auto my-3 ">
          {this.state.show ? "Hide" : "Show"}
        </Button>
        {this.state.show && <Pfp />}
      </div>
    );
  }
}
