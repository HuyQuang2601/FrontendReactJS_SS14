import React, { Component} from "react";

interface Student {
    email: string;
    password: string;
}

interface State {
    email: string;
    password: string;
    message: string;
}

export default class Login extends Component <object, State> {

    constructor (props: object) {
        super (props);
        this.state = {
            email: "",
            password: "",
            message: "",
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value} = e.target;
        this.setState ({
            ...this.state,
            [name]: value,
        } as unknown as State)
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const { email, password} = this.state;

        if (!email  || !password) {
            this.setState ({
                message: "Email, mật khẩu không được để trống",
            });
            return;
        }

        const accounts: Student[] = JSON.parse(localStorage.getItem("accounts") || "[]");

        const found = accounts.find(
            (acc) => acc.email === email && acc.password === password
        );

        if (found) {
            alert("Đăng nhập thành công");
        }else {
            alert("Email hoặc mật khẩu không đúng");
        }
    }

    render() {
        return (
            <div className="container" style={{ width: "300px", margin: "0 auto"}}>
                <form onSubmit={this.handleSubmit} className="form-layout">
                    <h3 style={{textAlign: "center"}}>Đăng nhập tài khoản</h3>

                    <div>
                    <label>Email:</label><br />
                    <input 
                    type="email"
                    name = "email"
                    value={this.state.email}
                    onChange={this.handleChange}
                    style={{ width: "100%", marginBottom: "10px" }}
                    /> <br />
                    </div>

                    <div>
                    <label>Mật khẩu:</label><br />
                    <input 
                    type="password"
                    name = "password"
                    value={this.state.password}
                    onChange={this.handleChange}
                    style={{ width: "100%", marginBottom: "10px" }}
                    /> <br />
                    </div>

                    <button type="submit">Đăng nhập</button>

                    {this.state.message && <p className="notice">{this.state.message}</p>}
                </form>

            </div>
        )
    }
}