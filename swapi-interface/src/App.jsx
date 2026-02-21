import React from 'react';

function App() {
  return (
    <div>
      <nav className="navbar navbar-expand navbar-dark navbar-custom mb-4">
        <div className="container">
          <div className="navbar-nav ms-auto">
            <a className="nav-link" href="#">Home</a>
            <a className="nav-link" href="#">About</a>
            <a className="nav-link" href="#">Documentation</a>
          </div>
        </div>
      </nav>

      <div className="container text-center mt-5">
        <div className="mb-5">
          <h1 className="display-1 fw-bold yellow-text">SWAPI</h1>
          <p className="lead fs-3">The Star Wars API</p>
          <p><a href="#" className="text-secondary small">(what happened to swapi.co?)</a></p>
        </div>

        <div className="row justify-content-center mb-5">
          <div className="col-md-8">
            <p className="fs-5">All the Star Wars data you've ever wanted:</p>
            <p className="fw-bold">Planets, Spaceships, Vehicles, People, Films and Species</p>
            <h4 className="mt-4 yellow-text">Now with The Force Awakens data!</h4>
          </div>
        </div>

        <hr className="border-secondary mb-5" />

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h2 className="mb-4">Try it now!</h2>

            <div className="input-group mb-2 shadow-sm">
              <span className="input-group-text">https://swapi.dev/api/</span>
              <input type="text" className="form-control" placeholder="people/1/" />
              <button className="btn btn-primary px-4" type="button">request</button>
            </div>

            <div className="text-start mb-4">
              <small className="text-secondary">
                Need a hint? try <span className="text-white text-decoration-underline">people/1/</span>
              </small>
            </div>

            <p className="text-start fs-4 mb-2">Result:</p>
            <div className="well-custom text-start">
              <pre>
                {`{
	"name": "Luke Skywalker",
	"height": "172",
	"mass": "77",
	"hair_color": "blond",
	"skin_color": "fair",
	"eye_color": "blue",
	"birth_year": "19BBY",
	"gender": "male",
	"homeworld": "https://swapi.dev/api/planets/1/",
	"films": [
		"https://swapi.dev/api/films/2/",
		"https://swapi.dev/api/films/6/",
		"https://swapi.dev/api/films/3/",
		"https://swapi.dev/api/films/1/",
		"https://swapi.dev/api/films/7/"
	],
	"species": [
		"https://swapi.dev/api/species/1/"
	],
	"vehicles": [
		"https://swapi.dev/api/vehicles/14/",
		"https://swapi.dev/api/vehicles/30/"
	],
	"starships": [
		"https://swapi.dev/api/starships/12/",
		"https://swapi.dev/api/starships/22/"
	],
	"created": "2014-12-09T13:50:51.644000Z",
	"edited": "2014-12-20T21:17:56.891000Z",
	"url": "https://swapi.dev/api/people/1/"
}
       `}
              </pre>
            </div>
          </div>
        </div>

        <div className="row mt-5 pt-5 g-4 text-start border-top border-secondary">
          <div className="col-md-4">
            <h5>What is this?</h5>
            <p className="small text-secondary">The Star Wars API, or "swapi" (Swah-pee) is the world's first quantified and programmatically-accessible data source for all the data from the Star Wars canon universe!

              We've taken all the rich contextual stuff from the universe and formatted into something easier to consume with software. Then we went and stuck an API on the front so you can access it all!</p>
          </div>
          <div className="col-md-4">
            <h5>How can I use it?</h5>
            <p className="small text-secondary">All the data is accessible through our HTTP web API. Consult our documentation if you'd like to get started.

              Helper libraries for popular programming languages are also provided so you can consume swapi in your favourite programming language, in a style that suits you.</p>
          </div>
          <div className="col-md-4">
            <h5>Contributing</h5>
            <p className="small text-secondary">swapi.co is not supported and maintained anymore. But since so many projects and tutorials used it as their educational playground, this is an "unofficial" branch.

              This project is open source and you can contribute on GitHub.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;