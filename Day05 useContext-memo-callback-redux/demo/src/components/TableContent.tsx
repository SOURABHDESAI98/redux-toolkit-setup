import { Component } from "react";


interface ITableContentProps {
    index:number;
  name: string;
  lastName: string;
  onRemove: (name: string) => void;
  onEdit: (name: string, lastName: string) => void;
}

class TableContent extends Component<ITableContentProps> {
  render() {
    const { index, name, lastName, onRemove, onEdit } = this.props;

    return (
      <tr key={index}>
        <td>
          <span>{name}</span>
        </td>
        <td>
          <span>{lastName}</span>
        </td>
        <td>
          <button onClick={() => onRemove(name)}>remove</button>
        </td>
        <td>
          <button onClick={() => onEdit(name, lastName)}>edit</button>
        </td>
      </tr>
    );
  }
}

export default TableContent;
