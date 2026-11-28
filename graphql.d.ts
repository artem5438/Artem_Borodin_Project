declare module '*.graphql' {
  import { DocumentNode } from 'graphql';

  export const GetCharacters: DocumentNode;
  export const GetCharacter: DocumentNode;
}
