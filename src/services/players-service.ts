import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as HttpResponse from "../utils/httt-helper";

export const getPlayerService = async () => {
    const data = await PlayerRepository.findAllPlayers();
    const response = await HttpResponse.ok(data);
    return response;
};


export const getPlayerByIdService = async (id: number) => {
    const data = await PlayerRepository.findPlayerById(id);
    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.notFound({ message: `Player with id ${id} not found` });
    }

    return response;

};

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;

    if (player && Object.keys(player).length !== 0) {
        await PlayerRepository.insertPlayer(player);
        response = await HttpResponse.created();
    } else {
        response = await HttpResponse.badrequest();
    }
    return response;
};

export const deletePlayerService = async (id: number) => {
    let response = null;
    const isDeleted = await PlayerRepository.deletePlayer(id);
    if (isDeleted) {
        response = await HttpResponse.ok({ message: 'deleted' });
    } else {
        response = await HttpResponse.notFound({ message: `Player with id ${id} not found` });
    }
    return response;
};


export const updatePlayerService = async (id: number, statistics: StatisticsModel) => {
    const data = await PlayerRepository.findAndUpdatePlayer(id, statistics);
    let response = null;

    if (!data) {
        response = await HttpResponse.notFound({ message: `Player with id ${id} not found` });
    } else {
        response = await HttpResponse.ok(data);
    }
    return response;

};     