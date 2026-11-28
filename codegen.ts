const config = {
  overwrite: true,
  schema: 'https://rickandmortyapi.com/graphql',
  documents: 'graphql/*.{tsx,ts,gql,graphql}',
  ignoreNoDocuments: true,
  hooks: { afterAllFileWrite: ['prettier --write'] },
  generates: {
    'graphql/__generated__/': {
      preset: 'client',
      config: {
        withHooks: true,
        useIndexSignature: true,
      },
      plugins: [
        // 'typescript',
        // 'typescript-operations',
        // 'typescript-react-apollo',
      ],
    },
  },
};

export default config;
