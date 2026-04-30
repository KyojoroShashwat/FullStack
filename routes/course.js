const express = require('express');
const router = express.Router();
const Course = require('../models/course');

const requireLogin = (req, res, next) => {
    if (!req.session.userId) {
        return res.redirect('/login');
    }
    next();
};

router.get('/courses', requireLogin, async (req, res) => {
    const courses = await Course.find({});
    res.render('courses/index', { courses });
});

router.get('/course/new', requireLogin, (req, res) => {
    res.render('courses/new');
});

router.post('/courses', requireLogin, async (req, res) => {
    const newCourse = new Course(req.body.course);
    await newCourse.save();
    res.redirect(`/courses/${newCourse._id}`);
});

router.get('/courses/:id', requireLogin, async (req, res) => {
    const course = await Course.findById(req.params.id);
    res.render('courses/show', { course });
});

router.get('/courses/:id/edit', requireLogin, async (req, res) => {
    const course = await Course.findById(req.params.id);
    res.render('courses/edit', { course });
});

router.put('/courses/:id', requireLogin, async (req, res) => {
    const { id } = req.params;
    const updateData = req.body.course;
    delete updateData.courseName; 
    const course = await Course.findByIdAndUpdate(id, updateData, { runValidators: true, new: true });
    res.redirect(`/courses/${course._id}`);
});

router.delete('/courses/:id/delete', requireLogin, async (req, res) => {
    const { id } = req.params;
    await Course.findByIdAndDelete(id);
    res.redirect('/courses');
});

module.exports = router;
