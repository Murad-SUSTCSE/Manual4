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

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
