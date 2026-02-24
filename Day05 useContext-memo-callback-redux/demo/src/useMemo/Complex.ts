const generateRandomName = () => {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const length = Math.floor(Math.random() * 6) + 4; // Random length between 4-9
  let name = "";
  for (let i = 0; i < length; i++) {
    name += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return name;
};

export type ComplexType = {
  id: number;
  name: string;
  flag: boolean;
};

export const array: ComplexType[] = new Array(10).fill(0).map((_, index) => ({
  id: index,
  name: generateRandomName(),
  flag: Math.random() < 0.5, // Randomly assign true or false
}));
