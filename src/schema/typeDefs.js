import { gql } from "apollo-server-express";

const typeDefs = gql`
  type Query {
    hello: String
    movie(id: ID!): Movie
    movies(filter: MovieFilter, page: Int = 1): [Movie!]!
    myFavorites: [Favorite!]!
  }

  enum Genre {
    ACTION
    ANIMATION
    COMEDY
    DRAMA
    ROMANCE
    SCIENCE_FICTION
    THRILLER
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
    genreIds: [Int!]!
  }

  input MovieFilter {
    genre: Genre
    minRating: Float
    year: Int
  }
`;

export default typeDefs;
