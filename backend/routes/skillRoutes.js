const express = require('express');
const router = express.Router();
const { getSkills, createSkill, deleteSkill, updateSkill } = require('../controllers/skillController');

router.get('/', getSkills);
router.post('/', createSkill);
router.delete('/:id', deleteSkill);
router.put('/:id', updateSkill);

module.exports = router;
