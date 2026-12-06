const express = require('express');
const router = express.Router();
const { layGioDaDat, taoDonDatSan } = require('../controllers/bookingController');

router.get('/gio-da-dat', layGioDaDat);


router.post('/', taoDonDatSan);

module.exports = router;