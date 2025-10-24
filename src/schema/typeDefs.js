import { gql } from "apollo-server-express";

const typeDefs = gql`
  type Query {
    hello: String
    movie(id: ID!): Movie
    myFavorites: [Favorite!]!
  }

  type Favorite {
    id: ID!
    movieId: ID! 
    title: String!
    addedAt: String!
  }

  input AddFavoriteInput {
    movieId: ID!
    title: String!
  }

  type Mutation {
    addFavorite(input: AddFavoriteInput!): Favorite
    removeFavorite(id: ID!): Boolean!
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
