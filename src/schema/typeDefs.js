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

  type Mutation {
    addFavorite(input: AddFavoriteInput!): Favorite
    removeFavorite(id: ID!): Boolean!
  }

  ##############
  # WE CAN APPLY INTERFACES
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

  ##############
  # WE USE TYPES

  type Favorite {
    id: ID!
    movieId: ID! 
    title: String!
    addedAt: String!
  }

  ##############
  # WE CAN USE ENUMS
  enum Genre {
    ACTION
    ANIMATION
    COMEDY
    DRAMA
    ROMANCE
    SCIENCE_FICTION
    THRILLER
  }

  ###################
  # WE USE INPUTS
  input MovieFilter {
    genre: Genre
    minRating: Float
    year: Int
  }

   input AddFavoriteInput {
  movieId: ID!
    title: String!
  }
`;

export default typeDefs;