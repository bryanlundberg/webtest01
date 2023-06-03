require('./config')
const { SECRET, MONGODB_URI } = require("./config");
const MongoStore = require("connect-mongo");
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const logger = require('morgan');
const session = require('express-session')
const passport = require('passport')
const indexRouter = require('./routes/index');
const apiRouter = require('./routes/api');
const paymentRoutes = require('./routes/payment')
const authRoutes = require('./routes/auth')
const { startMongooseDB } = require('./mongodb')
const app = express();



// settings
require("./strategies/discordStrategy");
startMongooseDB()
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));


// middlewares
app.use(
  session({
    secret: SECRET,
    cookie: {
      maxAge: 60000 * 60 * 24, // 1 day
      // secure: true
    },
    saveUninitialized: false,
    resave: false,
    name: "gdsgfdsgfdsgf",
    store: MongoStore.create({
      mongoUrl: MONGODB_URI,
    }),
  })
)
app.use(passport.initialize())
app.use(passport.session())

// Global variables
app.use((req, res, next) => {
  app.locals.user = req.user;
  next();
});

// routes
app.use('/', indexRouter);
app.use('/api', apiRouter);
app.use('/payment', paymentRoutes);
app.use('/auth', authRoutes)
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

module.exports = app;
