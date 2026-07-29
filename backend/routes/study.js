const express = require('express');
const router = express.Router();
const studyController = require('../controllers/studyController');

router.post('/flashcards', studyController.generateFlashcards);
router.post('/quiz', studyController.generateQuiz);

module.exports = router;
