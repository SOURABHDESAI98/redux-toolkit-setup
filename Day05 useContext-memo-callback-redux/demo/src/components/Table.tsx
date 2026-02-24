// import { Component } from "react";
// import TableContent from "./TableContent";
// import axios from "axios";
// type IProps = Record<string, never>;

// interface IEmp {
//   fname: string;
//   lname: string;
//   password?:string;
// }

// interface IErrors {
//   fname?: string;
//   lname?: string;
//   password?: string;
// }

// function validateEmployee(emp: IEmp): IErrors {
//   const errors: IErrors = {};
//   const fname = emp.fname?.trim() ?? "";
//   const lname = emp.lname?.trim() ?? "";

//   if (!fname) {
//     errors.fname = "First name is required.";
//   } else if (fname.length < 2) {
//     errors.fname = "First name must be at least 2 characters.";
//   }

//   if (!lname) {
//     errors.lname = "Last name is required.";
//   } else if (lname.length < 2) {
//     errors.lname = "Last name must be at least 2 characters.";
//   }

//   return errors;
// }

// interface IState {
//   emp: IEmp;
//   emps: IEmp[];
//   errors: IErrors;
//     isLoggedIn: boolean;
// }

// class Table extends Component<IProps, IState> {
//   state: IState = {
//     emp: { fname: "", lname: "", password:"" },
//     emps: [],
//     errors: validateEmployee({ fname: "", lname: "" }),
//      isLoggedIn: localStorage.getItem("isLoggedIn") === "true",
//   };

//   componentDidMount() {
//     // const xhr = new XMLHttpRequest();
//     //   xhr.open("GET", "https://dummyjson.com/users"); //readystate = 1
//     //   xhr.send();
//     //   xhr.onreadystatechange=()=>{
//     //     if(xhr.readyState===4 && xhr.status===200){

//     //       const resp=JSON.parse(xhr.responseText);
//     //       const employees=resp.users.map((u: any) => ({ fname: u.firstName, lname: u.lastName }));
//     //       console.log(employees);
//     //       this.setState({...this.state, emps:employees });
//     //     }
//     //   }

//     const axiosInstance = axios.create();
//     axiosInstance.get("https://dummyjson.com/users").then((resp) => {
//       const employees = resp.data.users.map((u: any) => ({
//         fname: u.firstName,
//         lname: u.lastName,
//       }));
//       console.log(employees);
//       this.setState({ ...this.state, emps: employees });
//     });
//   }
//   Change1 = () => {
//     this.setState({ emp: { ...this.state.emp, fname: "Jane" } });
//   };

//   OnTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const field = e.target.name as keyof IEmp;
//     const value = e.target.value;
//     const copyEmp: IEmp = { ...this.state.emp, [field]: value };
//     const errors = validateEmployee(copyEmp);
//     this.setState({ emp: copyEmp, errors });
//   };
//   Add = () => {
//     const errors = validateEmployee(this.state.emp);
//     if (Object.keys(errors).length > 0) {
//       this.setState({ errors });
//       return;
//     }

    

//     const copyEmps: IEmp[] = [...this.state.emps];
//     copyEmps.push(this.state.emp);
//     this.setState({ emps: copyEmps });
//     // this.setState({ emps: [...this.state.emps, this.state.emp] });
//     this.setState({
//       emp: { fname: "", lname: "" },
//       errors: validateEmployee({ fname: "", lname: "" }),
//     });
//   };

//   Login = () => {
//     if(this.state.emp.fname==="mahesh"){
    

//        window.alert(`${this.state.emp.fname}, ${this.state.emp.password}`);

//          localStorage.setItem("isLoggedIn", "true");
//        this.setState({ isLoggedIn: true });
//       window.alert("Login successful!");
//     }else{
//     localStorage.setItem("isLoggedIn", "false");
//       this.setState({ isLoggedIn: false });
//       window.alert("Invalid credentials. Try 'mahesh' 😊😈");
//       const img = new Image();
//       img.src = "https://th.bing.com/th/id/OIP.vx2MB2X6aycndTn0eE8h0QHaFJ?w=236&h=150&c=6&o=7&dpr=1.5&pid=1.7&rm=3";
//       img.style.width = "200px";
//       img.style.height = "200px";
//       img.style.position = "fixed";
//       img.style.top = "250px";
//       img.style.right = "550px";
//       img.style.zIndex = "1000";
      
//       const div = document.createElement("div");
//       div.appendChild(img);
//       document.body.appendChild(div);
//       setTimeout(() => div.remove(), 3000);
//     }
//   }

//   RemoveRow = (name: string) => {
    
//     const empsCopy = this.state.emps.filter((e) => e.fname !== name);
//     this.setState({ emps: empsCopy });
//     window.alert(`${name}: Why you removed me?? why dada why?? 😭`);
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
//   render() {
//     return (
//       // <React.Fragment>
//       <>
//         {/* <h1>Hello {this.state.emp.fname} {this.state.emp.lname}</h1>
//          */}
//         {/* <button onClick={this.Change1}>Click Me 1</button> */}
//         <hr />
//         <label htmlFor="fname">FName :</label>{" "}
//         <input
//           type="text"
//           value={this.state.emp.fname}
//           onChange={this.OnTextChange}
//           name="fname"
//           id="fname"
//           aria-invalid={!!this.state.errors.fname}
//           aria-describedby="fname-error"
//           aria-label="First name"
//         ></input>{" "}
//         {this.state.errors.fname && (
//           <div id="fname-error" role="alert" style={{ color: "red" }}>
//             {this.state.errors.fname}
//           </div>
//         )}
//         <br></br>
//         <label htmlFor="lname">LName :</label>{" "}
//         <input
//           type="text"
//           value={this.state.emp.lname}
//           name="lname"
//           onChange={this.OnTextChange}
//           id="lname"
//           aria-invalid={!!this.state.errors.lname}
//           aria-describedby="lname-error"
//           aria-label="Last name"
//         ></input>{" "}
//         {this.state.errors.lname && (
//           <div id="lname-error" role="alert" style={{ color: "red" }}>
//             {this.state.errors.lname}
//           </div>
//         )}
//   <br></br>
//         <label htmlFor="password">Password :</label>{" "}
//           <input
//           type="text"
//           value={this.state.emp.password}
//           name="password"
//           onChange={this.OnTextChange}
//           id="password"
//           aria-describedby="lname-error"
//           aria-label="password"
//         ></input>{" "}
//         <br></br>
//         {/* <button
//           onClick={this.Add}
//           disabled={Object.keys(this.state.errors).length > 0}
//         >
//           Add Employee
//         </button> */}
//         <button onClick={this.Login}>Login</button>
//         <hr />
//         {this.state.isLoggedIn &&  <>
//         <h2>Employees</h2>
//         <table>
//           {this.state.emps.map((e, index) => (
//             <TableContent
//               index={index}
//               name={e.fname}
//               lastName={e.lname}
//               onRemove={this.RemoveRow}
//               onEdit={this.EditRow}
//             />
//           ))}
//         </table>
//         </>}
        
//       </>
//       // </React.Fragment>
//     );
//   }
// }

// export default Table;


import { useState, useEffect } from "react";
import axios from "axios";
import TableContent from "./TableContent";

interface IEmp {
  fname: string;
  lname: string;
  password?: string;
}

interface IErrors {
  fname?: string;
  lname?: string;
}


function validateEmployee(emp: IEmp): IErrors {
  const errors: IErrors = {};
  const fname = emp.fname?.trim() ?? "";
  const lname = emp.lname?.trim() ?? "";

  if (!fname) {
    errors.fname = "First name is required.";
  } else if (fname.length < 2) {
    errors.fname = "First name must be at least 2 characters.";
  }

  if (!lname) {
    errors.lname = "Last name is required.";
  } else if (lname.length < 2) {
    errors.lname = "Last name must be at least 2 characters.";
  }

  return errors;
}

const Table = () => {
  const [emp, setEmp] = useState<IEmp>({ fname: "", lname: "", password: "" });
  const [emps, setEmps] = useState<IEmp[]>([]);
  const [errors, setErrors] = useState<IErrors>(validateEmployee({ fname: "", lname: "" }));
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(localStorage.getItem("isLoggedIn") === "true");

  useEffect(() => {
    const axiosInstance = axios.create();
    axiosInstance.get("https://dummyjson.com/users").then((resp) => {
      const employees = resp.data.users.map((u: any) => ({
        fname: u.firstName,
        lname: u.lastName,
      }));
      console.log(employees);
      setEmps(employees);
    });
  }, []);

  const OnTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name as keyof IEmp;
    const value = e.target.value;
    const copyEmp: IEmp = { ...emp, [field]: value };
    const newErrors = validateEmployee(copyEmp);
    setEmp(copyEmp);
    setErrors(newErrors);
  };

  const Login = () => {
    if(emp.fname==="mahesh"){

      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);
      window.alert("Login successful!");
    }else{
       localStorage.setItem("isLoggedIn", "false");
      setIsLoggedIn(false);
      window.alert("Invalid credentials. Try 'mahesh' 😊😈");
      const img = new Image();
      img.src = "https://th.bing.com/th/id/OIP.vx2MB2X6aycndTn0eE8h0QHaFJ?w=236&h=150&c=6&o=7&dpr=1.5&pid=1.7&rm=3";
      img.style.width = "200px";
      img.style.height = "200px";
      const div = document.createElement("div");
      div.appendChild(img);
      document.body.appendChild(div);
      setTimeout(() => div.remove(), 3000);
    }
  };

  const RemoveRow = (name: string) => {
    const empsCopy = emps.filter((e) => e.fname !== name);
    setEmps(empsCopy);
    window.alert(`${name}: Why you removed me?? why dada why?? 😭`);
  };

  const EditRow = (name: string, lname: string) => {
    const newFname = window.prompt("Enter new first name", name);
    if (newFname === null) return;
    const newLname = window.prompt("Enter new last name", lname);
    if (newLname === null) return;

    const updatedEmps = emps.map((e) =>
      e.fname === name && e.lname === lname
        ? { fname: newFname, lname: newLname }
        : e,
    );
    setEmps(updatedEmps);
  };

  return (
    <>
      <hr />
      <label htmlFor="fname">FName :</label>{" "}
      <input
        type="text"
        value={emp.fname}
        onChange={OnTextChange}
        name="fname"
        id="fname"
        aria-invalid={!!errors.fname}
        aria-describedby="fname-error"
        aria-label="First name"
      />{" "}
      {errors.fname && (
        <div id="fname-error" role="alert" style={{ color: "red" }}>
          {errors.fname}
        </div>
      )}
      <br />
      <label htmlFor="lname">LName :</label>{" "}
      <input
        type="text"
        value={emp.lname}
        name="lname"
        onChange={OnTextChange}
        id="lname"
        aria-invalid={!!errors.lname}
        aria-describedby="lname-error"
        aria-label="Last name"
      />{" "}
      {errors.lname && (
        <div id="lname-error" role="alert" style={{ color: "red" }}>
          {errors.lname}
        </div>
      )}
      <br />
      <label htmlFor="password">Password :</label>{" "}
      <input
        type="password"
        value={emp.password}
        name="password"
        onChange={OnTextChange}
        id="password"
        aria-describedby="password-error"
        aria-label="password"
      />{" "}
      <br />
      <button onClick={Login}>Login</button>
      <hr />
      {isLoggedIn && <>
        <h2>Employees</h2>
        <table>
          {emps.map((e, index) => (
            <TableContent
              key={index}
              index={index}
              name={e.fname}
              lastName={e.lname}
              onRemove={RemoveRow}
              onEdit={EditRow}
            />
          ))}
        </table>
      </>}
    </>
  );
};

export default Table;
