import { Request, Response } from 'express';
import { Connection } from 'mysql2/promise';

export const registerVolunteer = async (req: Request, res: Response, connection: Connection) => {
    try {
        const { name, email, phone } = req.body;
        await connection.execute('INSERT INTO Volunteers (name, email, phone) VALUES (?, ?, ?)', [name, email, phone]);
        res.status(201).json({ message: 'Volunteer registered successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to register volunteer' });
    }
};

