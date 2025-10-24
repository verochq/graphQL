import { gql } from 'apollo-server-express';

const typeDefs = gql`
  type Query {
    hello: String
    movie(id: ID!): Movie
  }

  type Movie {
    id: ID!
    title: String!
    overview: String
    releaseDate: String
    posterPath: String
  }
`;

export default typeDefs;