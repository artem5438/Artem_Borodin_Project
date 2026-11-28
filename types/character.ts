export interface ICharacter {
  id: string;
  name: string;
  status: string;
  image: string;
  species: string;
  gender: string;
  origin: {
      name: string;
  };
  location: {
      name: string;
  };
}