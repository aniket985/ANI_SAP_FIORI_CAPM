using my.Movies as my from '../db/schema';
service catalogService{
    entity Movies as projection on my.Movies;
}