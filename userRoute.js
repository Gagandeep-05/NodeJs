import express from 'express';
const router = express.Router();

router.get('/home', (req, res) => {
    res.send('This is first path route');
});
router.post('/admission', (req, res) => {
    res.send('this is second path route');
});

export default router;