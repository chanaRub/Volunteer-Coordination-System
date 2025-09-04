import { Router } from 'express';
import { Connection } from 'mysql2/promise';
import { registerVolunteer } from '../controllers/volunteerController';

const volunteerRoutes = (connection: Connection) => {
  const router = Router();

  router.post('/', (req, res) => registerVolunteer(req, res, connection));

  return router;
};

export default volunteerRoutes;

