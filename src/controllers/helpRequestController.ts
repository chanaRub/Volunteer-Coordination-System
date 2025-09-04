import { Request, Response } from 'express';
import { Connection } from 'mysql2/promise';
import EmailService from '../services/emailService';

export const getHelpRequests = async (req: Request, res: Response, connection: Connection) => {
    try {
        const [rows]: any = await connection.execute('SELECT * FROM HelpRequests');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve help requests' });
    }
};

export const getHelpRequestById = async (req: Request, res: Response, connection: Connection) => {
    try {
        const [rows]: any = await connection.execute('SELECT * FROM HelpRequests WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            res.status(404).json({ error: 'Help request not found' });
        } else {
            res.status(200).json(rows[0]);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve help request' });
    }
};

export const createHelpRequest = async (req: Request, res: Response, connection: Connection) => {
    try {
        const { title, description, location, priority } = req.body;
        await connection.execute('INSERT INTO HelpRequests (title, description, location, priority) VALUES (?, ?, ?, ?)', [title, description, location, priority]);
        res.status(201).json({ message: 'Help request created successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create help request' });
    }
};

export const volunteerForHelpRequest = async (req: Request, res: Response, connection: Connection) => {
    try {
        const { requestId, volunteerId } = req.body;
        await connection.execute('UPDATE HelpRequests SET status = "in progress", volunteerId = ? WHERE id = ?', [volunteerId, requestId]);
        res.status(200).json({ message: 'Volunteer assigned to help request' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to assign volunteer to help request' });
    }
};

export const closeHelpRequest = async (req: Request, res: Response, connection: Connection) => {
    try {
        await connection.execute('UPDATE HelpRequests SET status = "closed" WHERE id = ?', [req.params.id]);

        const [rows]: any = await connection.execute('SELECT * FROM HelpRequests WHERE id = ?', [req.params.id]);
        const helpRequest = rows[0];

        const [volunteerRows]: any = await connection.execute('SELECT * FROM Volunteers WHERE id = ?', [helpRequest.volunteerId]);
        const volunteer = volunteerRows[0];

        await EmailService.sendEmail(volunteer.email, 'Help Request Closed', `The help request "${helpRequest.title}" has been closed.`);

        res.status(200).json({ message: 'Help request closed successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to close help request' });
    }
};
