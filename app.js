const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const session = require('express-session');
const methodOverride = require('method-override');
const User = require('./models/user');

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/course');

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/labExamDB')
    .then(() => console.log('DB Connected'))
    .catch(err => console.log(err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: 'labexamsecret',
    resave: false,
    saveUninitialized: true
}));

app.use(async (req, res, next) => {
    if (req.session.userId) {
        const user = await User.findById(req.session.userId);
        res.locals.currentUser = user;
    } else {
        res.locals.currentUser = null;
    }
    next();
});

app.use('/', authRoutes);
app.use('/', courseRoutes);

app.get('/', (req, res) => {
    res.redirect('/courses');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
