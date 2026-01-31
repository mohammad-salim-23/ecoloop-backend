import { Router } from 'express';
import { authRoutes } from '../modules/user/user.route.js';
import { PostRoutes } from '../modules/post/post.route.js';
 

const router = Router();

const moduleRoutes = [
  {
    path: '/users',
    route: authRoutes
  },
  {
    path:'/post',
    route: PostRoutes
  }
];


 moduleRoutes.forEach((route) => router.use(route.path, route.route));



export default router;