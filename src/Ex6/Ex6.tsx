import React, { Component } from "react";

interface MyState {
  gender: string;
  submitted: boolean;
}

class GenderForm extends Component<object, MyState> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: "",
      submitted: false,
    };
  }

  changeGender = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: e.target.value });
  };

  submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    this.setState({ submitted: true });
  };

  render() {
    return (
      <form onSubmit={this.submitForm}>
        <p>Giới tính: {this.state.submitted ? this.state.gender : ""}</p>

        <input
          type="radio"
          name="gender"
          value="Nam"
          onChange={this.changeGender}
        /> Nam <br />

        <input
          type="radio"
          name="gender"
          value="Nữ"
          onChange={this.changeGender}
        /> Nữ <br />

        <input
          type="radio"
          name="gender"
          value="Khác"
          onChange={this.changeGender}
        /> Khác <br />

        <button type="submit">Submit</button>
      </form>
    );
  }
}

export default GenderForm;
