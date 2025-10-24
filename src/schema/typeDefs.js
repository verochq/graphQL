import { gql } from "apollo-server-express";

const typeDefs = gql`
  type Query {
    hello: String
    movie(id: ID!): Movie
    movies(filter: MovieFilter, page: Int = 1): [Movie!]!
    myFavorites: [Favorite!]!
    tvShow(id: ID!): TVShow
    searchMedia(query: String!): [MediaItem!]!
  }

  interface MediaItem {
    id: ID!
    title: String!
    overview: String
    posterPath: String
    releaseDate: String
  }

  type Movie implements MediaItem {
    id: ID!
    title: String!
    overview: String
    posterPath: String
    releaseDate: String
    genreIds: [Int!]!
  }
  
  type TVShow implements MediaItem {
    id: ID!
    title: String!
    overview: String
    posterPath: String
    releaseDate: String
    firstAirDate: String
    lastAirDate: String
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

  input MovieFilter {
    genre: Genre
    minRating: Float
    year: Int
  }
`;

export default typeDefs;