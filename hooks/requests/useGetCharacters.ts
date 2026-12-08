import { useRef } from 'react';
import { ApolloClient, NetworkStatus } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { GetCharacters } from '../../graphql/queries.graphql';
import { GetCharactersQuery, GetCharactersQueryVariables } from '../../graphql/__generated__/graphql';
import { ICharacter } from '../../types/character';

export const useGetCharacters = (apolloClient: ApolloClient) => {
  const { data, error, fetchMore, refetch, networkStatus } = useQuery<GetCharactersQuery, GetCharactersQueryVariables>(GetCharacters, {
    client: apolloClient,
    variables: { page: 1 },
    notifyOnNetworkStatusChange: true,
    refetchWritePolicy: 'overwrite',
  });

  const characters = (data?.characters?.results ?? []).filter(item => item != null) as ICharacter[];
  const next = data?.characters?.info?.next;
  const isBusy =
    networkStatus === NetworkStatus.loading ||
    networkStatus === NetworkStatus.fetchMore ||
    networkStatus === NetworkStatus.refetch;
  const loadingMore = useRef(false);

  const handleLoadMore = () => {
    if (loadingMore.current || isBusy || !next) {
      return;
    }

    loadingMore.current = true;

    fetchMore({
      variables: { page: next },
      updateQuery: (previous, { fetchMoreResult }) => {
        if (!fetchMoreResult.characters) {
          return previous;
        }

        return {
          characters: {
            ...fetchMoreResult.characters,
            results: [
              ...(previous.characters?.results ?? []),
              ...(fetchMoreResult.characters.results ?? []),
            ],
          },
        };
      },
    }).catch(() => {}).finally(() => {
      loadingMore.current = false;
    });
  };

  const handleRefresh = () => {
    if (isBusy) {
      return;
    }

    refetch({ page: 1 }).catch(() => {});
  };

  return {
    characters,
    error,
    handleLoadMore,
    handleRefresh,
    isLoading: networkStatus === NetworkStatus.loading,
    isFetchingMore: networkStatus === NetworkStatus.fetchMore,
    isRefreshing: networkStatus === NetworkStatus.refetch,
  };
};
