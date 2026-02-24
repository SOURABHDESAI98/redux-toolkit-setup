import React from "react";
import { array, type ComplexType } from "./Complex";

const Counter = () => {
  const [count, setCount] = React.useState(0);
  const [shuffledArray, setShuffledArray] = React.useState([...array]);


  const handleShuffle = () => {
    const newArray = [...shuffledArray];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    setShuffledArray(newArray);
  };

    const handleSearch = (searchText: string) => {
      const filteredNames = array.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase()),
      );
      setShuffledArray(filteredNames);
    };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}> Increase count</button>



      <button onClick={handleShuffle}> shuffle array </button>
            <SearchComponent onSearch={handleSearch} />
            {<DisplayArray array={shuffledArray} />}
    </div>
  );
};

export default Counter;




const DisplayArray = ({ array }: { array: ComplexType[] }) => {
  return (
    <div>
      {array.map((item) => (
        <div key={item.id}>
          <p>
            ID: {item.id}, name: {item.name}
          </p>
        </div>
      ))}
    </div>
  )
}
interface SearchComponentProps {
  onSearch: (searchText: string) => void;
}

const SearchComponent = ({ onSearch }: SearchComponentProps) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by name"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  )
}

  

