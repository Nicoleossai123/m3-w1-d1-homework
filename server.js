var express = require('express');
var app = express();
var path = require('path');

// Server listens on port 5000
app.listen(5000, function() {
    console.log("The NodeJS server on port 5000 is now running....");
});

// Middleware
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Route handling
app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get("/about", function(req, res) {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get("/contact", function(req, res) {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Handle invalid requests - this should be the LAST route
app.use(function(req, res) {
    res.status(404).send("<h1>Invalid Request!</h1>");
});