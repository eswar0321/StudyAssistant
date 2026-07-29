const groqService = require('../services/groqService');
const validateJSON = require('../utils/validateJSON');

exports.generateFlashcards = async (req, res) => {
  try {
    const { notes } = req.body;
    if (!notes || notes.trim() === '') {
      return res.status(400).json({ error: 'Notes are required' });
    }

    const aiResponse = await groqService.generateFlashcardsPrompt(notes);
    
    if (!aiResponse) {
      return res.status(500).json({ error: 'AI returned no content' });
    }

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(aiResponse);
    } catch (e) {
      console.error('Invalid JSON from AI:', aiResponse);
      return res.status(500).json({ error: 'Invalid AI response. Please try again.' });
    }

    const isValid = validateJSON.validateFlashcards(parsedResponse);
    if (!isValid) {
      console.error('Unexpected JSON shape:', parsedResponse);
      return res.status(500).json({ error: 'Unexpected AI response shape.' });
    }

    res.json(parsedResponse);

  } catch (error) {
    console.error('Error generating flashcards:', error);
    res.status(500).json({ error: 'Server unavailable or AI generation failed.' });
  }
};

exports.generateQuiz = async (req, res) => {
  try {
    const { notes } = req.body;
    if (!notes || notes.trim() === '') {
      return res.status(400).json({ error: 'Notes are required' });
    }

    const aiResponse = await groqService.generateQuizPrompt(notes);

    if (!aiResponse) {
      return res.status(500).json({ error: 'AI returned no content' });
    }

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(aiResponse);
    } catch (e) {
      console.error('Invalid JSON from AI:', aiResponse);
      return res.status(500).json({ error: 'Invalid AI response. Please try again.' });
    }

    const isValid = validateJSON.validateQuiz(parsedResponse);
    if (!isValid) {
      console.error('Unexpected JSON shape:', parsedResponse);
      return res.status(500).json({ error: 'Unexpected AI response shape.' });
    }

    res.json(parsedResponse);

  } catch (error) {
    console.error('Error generating quiz:', error);
    res.status(500).json({ error: 'Server unavailable or AI generation failed.' });
  }
};
