const express = require('express');
const router = express.Router();
const {get} = require( "../redis/index");

router.get('/', async (_, res) => {
  let added = await get('added_todos')
  if(!added) {
    added = 0;
  }
  res.json({"added_todos": parseInt(added)});
});
module.exports = router; 