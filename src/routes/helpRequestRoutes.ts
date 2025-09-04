import { Router } from 'express';
import { Connection } from 'mysql2/promise';
import { getHelpRequests, getHelpRequestById, createHelpRequest, volunteerForHelpRequest, closeHelpRequest } from '../controllers/helpRequestController';

const helpRequestRoutes = (connection: Connection) => {
  const router = Router();

  router.get('/', (req, res) => getHelpRequests(req, res, connection));
  router.get('/:id', (req, res) => getHelpRequestById(req, res, connection));
  router.post('/', (req, res) => createHelpRequest(req, res, connection));
  router.post('/volunteer', (req, res) => volunteerForHelpRequest(req, res, connection));  
  router.post('/:id/close', (req, res) => closeHelpRequest(req, res, connection));

  return router;
};

export default helpRequestRoutes;

