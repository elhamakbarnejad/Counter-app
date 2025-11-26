import React, { Component } from "react";

export default class counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }
  addHandler() {
    this.setState((prev) => {
      return {
        count: prev.count + 1,
      };
    });
  }
  minusHandler() {
    this.setState((prev) => {
      return {
        count: prev.count - 1,
      };
    });
  }
  render() {
    return (
      <div className="container">
        <h1 className="main-title">Counter-App</h1>
        <h3 className="resault-number">{this.state.count}</h3>
        <div className="btns-container">
          <button
            className="plus-btn btn-elem"
            onClick={this.addHandler.bind(this)}
          >
            Plus
          </button>
          <button
            className="minus-btn btn-elem"
            onClick={this.minusHandler.bind(this)}
          >
            Minus
          </button>
        </div>
      </div>
    );
  }
}
