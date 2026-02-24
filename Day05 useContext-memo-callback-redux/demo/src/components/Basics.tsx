import { Component } from "react";
import Table from "./Table";

interface IEmp {
  fname: string;
  lname: string;
}

interface IState {
  emp: IEmp;
  emps: IEmp[];
}
type IProps = Record<string, never>;
export default class Basics extends Component<IProps, IState> {
  state: IState = {
    emp: { fname: "John", lname: "Doe" },
    emps: [
      { fname: "John", lname: "Doe" },
      { fname: "Brocke", lname: "Lesnar" },
      { fname: "Under", lname: "Taker" },
      { fname: "Roman", lname: "Reigns" },
    ],
  };

  render() {
    return (
       <Table />
    );
  }
}
