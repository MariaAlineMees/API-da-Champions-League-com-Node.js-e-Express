import { ClubModel } from '../models/club-model';
import fs from 'fs/promises';

export const findAllClubs = async (): Promise<ClubModel[]> => {
    const data = await fs.readFile('./src/data/clubs.json', 'utf-8');
    try {
        const clubs: ClubModel[] = JSON.parse(data);
        return clubs;
    } catch (error) {
        console.error("Error parsing clubs.json:", error);

        return [];
    }
};
