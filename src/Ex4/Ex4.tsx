import { Component } from 'react';

interface StateType {
  slogan: string;
}

export default class slogan extends Component<object, StateType> {
  constructor(props: object) {
    super(props);
    this.state = {
      slogan: "Học code để đi làm",
    };
  }

  changeState = () => {
    this.setState({
      slogan:
        this.state.slogan === "Học code để đi làm"
          ? "Học code sẽ thành công. Cố lên!!!"
          : "Học code để đi làm",
    });
  };

  render() {
    return (
      <div>
        <h1>Slogan: {this.state.slogan}</h1>
        <button onClick={this.changeState}>Change state</button>
      </div>
    );
  }
}
