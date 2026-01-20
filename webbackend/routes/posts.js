const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');

router.post('/', auth, postController.upload, postController.createPost);
router.get('/', postController.getAllPosts);
router.get('/my-posts', auth, postController.getMyPosts);
router.get('/:id', auth, postController.getPost);
router.delete('/:id', auth, postController.deletePost);

module.exports = router;