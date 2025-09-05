sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"moviescollections/test/integration/pages/MoviesList",
	"moviescollections/test/integration/pages/MoviesObjectPage"
], function (JourneyRunner, MoviesList, MoviesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('moviescollections') + '/index.html',
        pages: {
			onTheMoviesList: MoviesList,
			onTheMoviesObjectPage: MoviesObjectPage
        },
        async: true
    });

    return runner;
});

