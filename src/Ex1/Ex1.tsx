import { Component } from 'react';

interface StateType {
  userName: string;
}

export default class Ex1 extends Component<object, StateType> {
  constructor(props: object) {
    super(props);
    this.state = {
      userName: "Huy Quang"
  }
}

  render() {
    return (
      <div>
        <p>{this.state.userName}</p>
      </div>
    );
  }
}

