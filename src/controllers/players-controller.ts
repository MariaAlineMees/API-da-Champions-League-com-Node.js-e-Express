import { Request, response, Response } from 'express';
import * as service from '../services/players-service';
import * as HttpResponse from '../utils/httt-helper';
import { StatisticsModel } from '../models/statistics-model';

export const getPlayer = async (req: Request, res: Response) => {
    const httpResponse = await service.getPlayerService();
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
    const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const id = parseInt(idParam, 10);

    if (Number.isNaN(id)) {

        const errorResponse = await HttpResponse.badrequest();
        return res.status(errorResponse.statusCode).json(errorResponse.body);
    }

    const httpResponse = await service.getPlayerByIdService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postPlayer = async (req: Request, res: Response) => {
    const bodyValues = req.body;
    const httpResponse = await service.createPlayerService(bodyValues);

    if (httpResponse) {
        res.status(httpResponse.statusCode).json(httpResponse.body);
    }

};


export const deletePlayer = async (req: Request, res: Response) => {
    const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const id = parseInt(idParam, 10);

    if (Number.isNaN(id)) {
        const errorResponse = await HttpResponse.badrequest();
        return res.status(errorResponse.statusCode).json(errorResponse.body);
    }

    const httpResponse = await service.deletePlayerService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updatePlayer = async (req: Request, res: Response) => {
    const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const id = parseInt(idParam, 10);
    const bodyValues: StatisticsModel = req.body;
    const httpResponse = await service.updatePlayerService(id, bodyValues);
    res.status(httpResponse.statusCode).json(httpResponse.body);

};
