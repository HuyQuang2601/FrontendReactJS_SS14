import React, { Component } from "react";

interface ProductState {
  id: string;
  productName: string;
  price: number | string;
  quantity: number | string;
}

export default class ProductForm extends Component<object, ProductState> {
  constructor(props: object) {
    super(props);
    this.state = {
      id: "",
      productName: "",
      price: "",
      quantity: ""
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value
    } as Pick<ProductState, keyof ProductState>);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const product = {
      id: this.state.id,
      productName: this.state.productName,
      price: (this.state.price),
      quantity: (this.state.quantity)
    };

    console.log(product);
  };

  render() {
    return (
      <div style={{ width: "250px", margin: "20px auto", border: "1px solid #ccc", padding: "20px" }}>
        <h2 style={{ textAlign: "center" }}>Thêm mới sản phẩm</h2>
        <form onSubmit={this.handleSubmit}>
          <label>Mã sản phẩm</label>
          <input
            type="text"
            name="id"
            value={this.state.id}
            onChange={this.handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <label>Tên sản phẩm</label>
          <input
            type="text"
            name="productName"
            value={this.state.productName}
            onChange={this.handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <label>Giá</label>
          <input
            type="number"
            name="price"
            value={this.state.price}
            onChange={this.handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <label>Số lượng</label>
          <input
            type="number"
            name="quantity"
            value={this.state.quantity}
            onChange={this.handleChange}
            style={{ width: "100%", marginBottom: "10px" }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "8px",
              backgroundColor: "blue",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Đăng ký
          </button>
        </form>
      </div>
    );
  }
}
