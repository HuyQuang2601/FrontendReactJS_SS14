import { Component } from 'react';

interface StateType {
  company: string;
}

export default class Company extends Component<object, StateType> {
  constructor(props: object) {
    super(props);
    this.state = {
      company: "Rikkei Academy",
    };
  }

  changeState = () => {
    this.setState({
      company:
        this.state.company === "Rikkei Academy"
          ? "RikkeiSoft"
          : "Rikkei Academy",
    });
  };

  render() {
    return (
      <div>
        <h1>Company: {this.state.company}</h1>
        <button onClick={this.changeState}>Change state</button>
      </div>
    );
  }
}
