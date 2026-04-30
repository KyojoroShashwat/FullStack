const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcrypt');

router.get('/register', (req, res) => {
    res.render('register');
});

router.post('/register', async (req, res) => {
    try {
        const { name, username, password, gender, number, coursesEnrolled } = req.body;
        const user = new User({
            name,
            username,
            password,
            gender,
            number,
            coursesEnrolled: coursesEnrolled ? coursesEnrolled.split(',').map(c => ({ courseName: c.trim() })) : []
        });
        await user.save();
        req.session.userId = user._id;
        res.redirect('/courses');
    } catch (e) {
        res.redirect('/register');
    }
});

router.get('/login', (req, res) => {
    res.render('login');
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (user) {
        const isValid = await bcrypt.compare(password, user.password);
        if (isValid) {
            req.session.userId = user._id;
            return res.redirect('/courses');
        }
    }
    res.redirect('/login');
});

router.post('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

module.exports = router;
