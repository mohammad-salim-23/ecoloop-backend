import express from 'express';
import auth from '../../middleware/auth.js';
import { PostControllers } from './post.controller.js';


const router = express.Router();


router.post('/create-post', auth('user'), PostControllers.handlePost);

// collector post
router.get('/', auth('micro_collector', 'hub', 'admin'), PostControllers.getAllPosts);

// fixed: get single post route with proper id validation
router.get('/:id', auth('user', 'micro_collector', 'hub'), PostControllers.getSinglePost);

export const PostRoutes = router;