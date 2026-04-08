export default {
    overwrite: true,
    schema: '../backend/schema.gql',
    documents: './**/!(*.d).{ts,tsx}',
    generates: {
      './graphql/graphql-types.ts': {
        plugins: [
          'typescript',
          'typescript-operations',
          'typescript-react-apollo',
          // {
          //   'typescript-mongodb': {
          //     scalars: {
          //       ObjectId: 'ObjectId',
          //     },
          //   },
          // },
        ],
        config: {
          // scalars: {
          //   ObjectId: '../scalars/objectId.scalar#objectId',
          //   SALESObjectId: '../scalars/objectId.scalar#objectId',
          // },
          namingConvention: {
            enumValues: 'keep'
          }
        }
      }
    }
  };