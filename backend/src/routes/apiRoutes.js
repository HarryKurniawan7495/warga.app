const express = require('express');
const { getAll, getById, create, update, remove } = require('../controllers/genericController');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Warga App API - use /api/:resource' });
});

router.get('/:entity', getAll);
router.get('/:entity/:id', getById);
router.post('/:entity', create);
router.put('/:entity/:id', update);
router.delete('/:entity/:id', remove);

module.exports = router;
