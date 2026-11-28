import { ApolloClient } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { GetCharacter } from '../../graphql/queries.graphql';
import { GetCharacterQuery, GetCharacterQueryVariables } from '../../graphql/__generated__/graphql';
import { ICharacter } from '../../types/character';

export const useGetCharacter = (apolloClient: ApolloClient, id: string) => {
  const { data, loading, error } = useQuery<GetCharacterQuery, GetCharacterQueryVariables>(GetCharacter, {
    client: apolloClient,
    variables: { id },
  });

  return {
    character: (data?.character ?? null) as ICharacter | null,
    loading,
    error,
  };
};
