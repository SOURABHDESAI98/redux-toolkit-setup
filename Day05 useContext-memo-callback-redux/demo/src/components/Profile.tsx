import type React from "react";

interface ProfileProps {
  props: {
    name: string;
    age: number;
    role: string;
  };
}

const Profile: React.FC<ProfileProps> = ({ props }) => {
  const { name, age, role } = props;
  return (
    <div>
      <h1>name: {name}</h1>
      <h2>age: {age}</h2>
      <h3>role: {role}</h3>
    </div>
  );
};

export default Profile