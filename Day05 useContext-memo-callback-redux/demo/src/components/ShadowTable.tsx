
// import { Component } from "react";
// import TableContent from "./TableContent";
// // import UI from './UI';
// type IProps = Record<string, never>;

// interface IEmp {
//   fname: string;
//   lname: string;
// }

// interface IState {
//   emp: IEmp;
//   emps: IEmp[];
//   errors:IEmp
// }

// class Table extends Component<IProps, IState> {
//   state: IState = {
//     emp: { fname: "", lname: "" },
//     emps: [],
//     errors:{fname:"", lname:""}
//   };
//   Change1 = () => {
//     this.setState({ emp: { ...this.state.emp, fname: "Jane" } });
//   };

//   OnTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const field = e.target.name as keyof IEmp;
//     const value = e.target.value;
//    switch(field){
// case "fname":
//   if(value.trim() === ""){
//     this.setState({...this.state, errors:{...this.state.errors, fname:"First name is required."}})
//   }else if(value.trim().length <2){
//     this.setState({...this.state, errors:{...this.state.errors, fname:"First name must be at least 2 characters."}})
//   }else{
//     this.setState({...this.state, errors:{...this.state.errors, fname:""}})
//   }
  
//   break;
//   case "lname":
//       if(value.trim() === ""){
//     this.setState({...this.state, errors:{...this.state.errors, lname:"Last name is required."}})
//   }else if(value.trim().length <2){
//     this.setState({...this.state, errors:{...this.state.errors, lname:"Last name must be at least 2 characters."}})
//   }else{
//     this.setState({...this.state, errors:{...this.state.errors, lname:""}})
//   }
//   break;
 
//    }
//     const copyEmp: IEmp = { ...this.state.emp, [field]: value };
//     this.setState({ emp: copyEmp });
//   };
//   Add = () => {
//     const copyEmps: IEmp[] = [...this.state.emps];
//     copyEmps.push(this.state.emp);
//     this.setState({ emps: copyEmps });
//     this.setState({ emp: { fname: "", lname: "" } });
//   };

//   RemoveRow = (name: string) => {
//     debugger;
//     const empsCopy = this.state.emps.filter((e) => e.fname !== name);
//     this.setState({ emps: empsCopy });
//   };

//   EditRow = (name: string, lname: string) => {
//     const newFname = window.prompt("Enter new first name", name);
//     if (newFname === null) return;
//     const newLname = window.prompt("Enter new last name", lname);
//     if (newLname === null) return;

//     const updatedEmps = this.state.emps.map((e) =>
//       e.fname === name && e.lname === lname
//         ? { fname: newFname, lname: newLname }
//         : e,
//     );
//     this.setState({ emps: updatedEmps });
//   };
// // ...existing code...
// render() {
//   const isValid = this.state.errors.lname === "" && this.state.errors.fname === "";
//   return (
//     <>
//       <hr />
//       <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', alignItems: 'flex-start' }}>
//         <div style={{ display: 'flex', flexDirection: 'column', width: '220px' }}>
//           <label htmlFor="fname">FName :</label>
//           <input
//             type="text"
//             value={this.state.emp.fname}
//             onChange={this.OnTextChange}
//             name="fname"
//             id="fname"
//             aria-label="First name"
//             aria-invalid={!!this.state.errors.fname}
//             aria-describedby="fname-error"
//           />
//           <div style={{ minHeight: '18px' }}>
//             {this.state.errors.fname && (
//               <span id="fname-error" style={{ color: 'red' }}>{this.state.errors.fname}</span>
//             )}
//           </div>
//         </div>

//         <div style={{ display: 'flex', flexDirection: 'column', width: '220px' }}>
//           <label htmlFor="lname">LName :</label>
//           <input
//             type="text"
//             value={this.state.emp.lname}
//             name="lname"
//             onChange={this.OnTextChange}
//             id="lname"
//             aria-label="Last name"
//             aria-invalid={!!this.state.errors.lname}
//             aria-describedby="lname-error"
//           />
//           <div style={{ minHeight: '18px' }}>
//             {this.state.errors.lname && (
//               <span id="lname-error" style={{ color: 'red' }}>{this.state.errors.lname}</span>
//             )}
//           </div>
//         </div>

//         <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
//           <button
//             disabled={!isValid}
//             style={isValid ? {} : { backgroundColor: 'gray' }}
//             onClick={this.Add}
//           >
//             Add Employee
//           </button>
//         </div>
//       </div>

//       <hr />
//       <h2>Employees</h2>
//       <table>
//         {this.state.emps.map((e, index) => (
//           <TableContent
//             index={index}
//             name={e.fname}
//             lastName={e.lname}
//             onRemove={this.RemoveRow}
//             onEdit={this.EditRow}
//           />
//         ))}
//       </table>
//     </>
//   );
// }
// // ...existing code...
//   }


// export default Table;
