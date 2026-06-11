//display one single joke
router.get('/japi/activities/:id', (req, res) => {
    let sql = 'SELECT * FROM activities WHERE id = ?';
    db.query(sql, [req.params.id], (error, results) => {
        if (error) throw error;
        res.json(results[0]);
    });
});
