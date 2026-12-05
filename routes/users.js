var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/message/:id', function(req, res, next) {
  const id = req.params.id;
  if (id === '1') {
    res.json({ message: 'arsii' });
  } else if (id === '2') {
    res.json({ message: 'Not arsii' });
  } else {
    res.status(404).json({ error: 'Message not found' });
  }
});



module.exports = router;
