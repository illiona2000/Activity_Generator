//add middleware and dependencies
const express = require('express');
const path= require('path');
const app = express();
const port = 3000;
const db = require('./config/dbinfo');
const apiRouter = require('./apiserver');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/japi', apiRouter);

// serve static files from app/
app.use(express.static(path.join(__dirname)));

//Entry point for the web application
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

//404 route
app.use((req, res) => {
  res.status(404).send(`
    <html>
      <head>
        <title>Page Not Found</title>
      </head>
      <body>
        <h1>The page you are trying to access does not exist</h1>
        <p>Don't know what to do? Get activity ideas by going to the:</p>
        <p> Main page <a href="/">Home Page</a></p>
      </body>
    </html>`);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});