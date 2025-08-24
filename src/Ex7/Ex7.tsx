import React, { Component, createRef, type ReactNode } from "react";

interface Student {
    name: string;
    email: string;
    password: string;
    phone: string;
}

interface State {
    name: string;
    email: string;
    password: string;
    phone: string;
    message: string;
}

export default class Register extends Component <object, State> {
    nameInputRef = createRef <HTMLInputElement>();

    constructor (props: object) {
        super (props);
        this.state = {
            name: "",
            email: "",
            password: "",
            phone: "",
            message: "",
        };
    }

    componentDidMount() {
        if (this.nameInputRef.current) {
            this.nameInputRef.current.focus();
        }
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

        const { name, email, password, phone} = this.state;

        if (!name || !email || !password) {
            this.setState ({
                message: "Tên sinh viên, Email, mật khẩu không được để trống",
            });
            return;
        }

        let accounts: Student[] = JSON.parse(localStorage.getItem("accounts") || "[]");

        const isExist = accounts.some((acc) => acc.email === email);
        if (isExist) {
            this.setState ({message: "Email đã tồn tại"});
            return;
        }

        const newAccount: Student = {name, email, password, phone};

        accounts.push(newAccount);

        localStorage.setItem("accounts", JSON.stringify(accounts));

        this.setState ({
            name: "",
            email: "",
            password: "",
            phone: "",
            message: "Đăng ký tài khoản thành công"
        })

        if (this.nameInputRef.current) {
            this.nameInputRef.current.focus();
        }
    }

    render() {
        return (
            <div className="container" style={{ width: "300px", margin: "0 auto" }}>
                <form onSubmit={this.handleSubmit} className="form-layout">
                    <h3 style={{textAlign: "center"}}>Đăng ký tài khoản</h3>
                    <div>
                    <label>Tên sinh viên:</label><br />
                    <input 
                    type="text"
                    name = "name"
                    ref={this.nameInputRef}
                    value={this.state.name}
                    onChange={this.handleChange}
                    style={{width: "100%" , marginBottom: "10px"}}
                    /> <br />
                    </div>

                    <div>
                    <label>Email:</label><br />
                    <input 
                    type="email"
                    name = "email"
                    value={this.state.email}
                    onChange={this.handleChange}
                     style={{width: "100%", marginBottom: "10px"}}
                    /> <br />
                    </div>

                    <div>
                    <label>Mật khẩu:</label><br />
                    <input 
                    type="password"
                    name = "password"
                    value={this.state.password}
                    onChange={this.handleChange}
                     style={{width: "100%",  marginBottom: "10px"}}
                    /> <br />
                    </div>

                    <div>
                    <label>Số điện thoại:</label><br />
                    <input 
                    type="text"
                    name = "phone"
                    value={this.state.phone}
                    onChange={this.handleChange}
                     style={{width: "100%", marginBottom: "10px"}}
                    /> <br />
                    </div>

                    <button type="submit">Đăng ký</button>

                    {this.state.message && <p className="notice">{this.state.message}</p>}
                </form>

            </div>
        )
    }
}