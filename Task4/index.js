const express = require('express');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const app = express();
app.use(bodyParser.json());

// Load Swagger YAML
const swaggerDocument = YAML.load('./api/swagger.yaml');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Mock movie data
let movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan" },
  { id: 2, title: "Interstellar", director: "Christopher Nolan" },
  { id: 3, title: "The Matrix", director: "Lana & Lilly Wachowski" }
];

// Route for GET /movies
app.get('/movies', (req, res) => {
  res.json(movies);
});

app.put('/movies/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, director } = req.body;

  let movie = movies.find(m => m.id === id);
  if (!movie) {
    return res.status(404).send("Movie not found");
  }

  // Update fields if provided
  if (title) movie.title = title;
  if (director) movie.director = director;

  res.json(movie);
});

app.post('/movies', (req, res) => {
  const { title, director } = req.body;
  const newMovie = {
    id: movies.length + 1,
    title,
    director
  };
  movies.push(newMovie);
  res.json(newMovie);
});

// Mock car repository
let cars = [
  { id: 1, make: "Toyota", model: "Corolla", owner: "Alice" },
  { id: 2, make: "Honda", model: "Civic", owner: "Bob" }
];

// GET /cars/:id - fetch a car
app.get('/cars/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const car = cars.find(c => c.id === id);
  if (!car) {
    return res.status(404).send("Car not found");
  }
  res.json(car);
});

// PUT /cars/:id - add or update a car
app.put('/cars/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { make, model, owner } = req.body;

  let car = cars.find(c => c.id === id);
  if (car) {
    // update existing
    if (make) car.make = make;
    if (model) car.model = model;
    if (owner) car.owner = owner;
  } else {
    // create new
    car = { id, make, model, owner };
    cars.push(car);
  }

  res.json(car);
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

