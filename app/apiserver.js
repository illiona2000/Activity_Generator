const express = require('express');
const db = require('./config/dbinfo');
const router = express.Router();

router.post('/activities', (req, res) => {
    let activity = req.body;
    let sql = 'INSERT INTO activities (activity) VALUES (?)';
    let values = [activity.activity];
    db.query(sql, values, (error, results) => {
        if (error) throw error;
        res.send('activity added');
    });
});

router.get('/activities', (req, res) => {
    let sql = 'SELECT * FROM activities';
    db.query(sql, (error, results) => {
        if (error) throw error;
        res.json(results);
    });
}); 

// return one random activity
router.get('/activities/random', (req, res) => {
  const sql = 'SELECT * FROM activities ORDER BY RAND() LIMIT 1';
  db.query(sql, (error, results) => {
    if (error) return res.status(500).json({ error: error.message });
    if (!results || results.length === 0) return res.status(404).json({ error: 'No activities found' });
    res.json(results[0]);
  });
});

router.put('/activities/:id', (req, res) => {
    let activity = req.body;
    let sql = 'UPDATE activities SET activity = ? WHERE id = ?';
    let values = [activity.activity, req.params.id];
    db.query(sql, values, (error, results) => {
        if (error) throw error;
        res.send('activity updated');
    });
});

router.delete('/activities/:id', (req, res) => {
    let sql = 'DELETE FROM activities WHERE id = ?';
    let values = [req.params.id];
    db.query(sql, values, (error, results) => {
        if (error) throw error;
        res.send('activity deleted');
    });
});

module.exports = router;
