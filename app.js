var createError = require('http-errors'); // Import the http-errors module to create HTTP errors
var express = require('express'); // Import the Express framework
var path = require('path'); // Import the path module to work with file and directory paths
var cookieParser = require('cookie-parser'); // Import the cookie-parser middleware to parse cookies in incoming requests
var logger = require('morgan'); // Import the morgan middleware for logging HTTP requests
var http = require('http'); // Import the built-in http module to create an HTTP server

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express(); // Create an instance of the Express application

app.use(logger('dev')); // Use the morgan middleware for logging HTTP requests in development format
app.use(express.json()); // Use the built-in middleware to parse incoming requests with JSON payloads
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/api', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

const server = http.createServer(app);
server.listen(5000, () => {
  console.log('Server is running on port 5000');
});