const express = require('express');
const router = express.Router();
const { getHighlights, createHighlight, deleteHighlight } = require('../controllers/highlightController');

router.get('/', getHighlights);
router.post('/', createHighlight);
router.delete('/:id', deleteHighlight);

module.exports = router;
