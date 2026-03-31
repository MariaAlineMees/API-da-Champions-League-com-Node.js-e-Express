import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "Robert Lewandowski",
    club: "Barcelona",
    nationality: "Poland",
    position: "Forward",
    statistics: { Overall: 88, Pace: 75, Shooting: 91, Passing: 70, Dribbling: 83, Defending: 44, Physical: 82 }
  },
  {
    id: 2,
    name: "Kylian Mbappé",
    club: "Real Madrid",
    nationality: "France",
    position: "Forward",
    statistics: { Overall: 91, Pace: 97, Shooting: 90, Passing: 80, Dribbling: 92, Defending: 36, Physical: 78 }
  },
  {
    id: 3,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Norway",
    position: "Forward",
    statistics: { Overall: 91, Pace: 89, Shooting: 93, Passing: 66, Dribbling: 80, Defending: 45, Physical: 88 }
  },
  {
    id: 4,
    name: "Vinícius Júnior",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Forward",
    statistics: { Overall: 90, Pace: 95, Shooting: 82, Passing: 81, Dribbling: 91, Defending: 29, Physical: 68 }
  },
  {
    id: 5,
    name: "Harry Kane",
    club: "Bayern München",
    nationality: "England",
    position: "Forward",
    statistics: { Overall: 90, Pace: 69, Shooting: 93, Passing: 84, Dribbling: 83, Defending: 49, Physical: 83 }
  },
  {
    id: 6,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Belgium",
    position: "Midfielder",
    statistics: { Overall: 91, Pace: 72, Shooting: 88, Passing: 94, Dribbling: 87, Defending: 65, Physical: 78 }
  },
  {
    id: 7,
    name: "Jude Bellingham",
    club: "Real Madrid",
    nationality: "England",
    position: "Midfielder",
    statistics: { Overall: 88, Pace: 79, Shooting: 82, Passing: 83, Dribbling: 87, Defending: 78, Physical: 82 }
  },
  {
    id: 8,
    name: "Mohamed Salah",
    club: "Liverpool",
    nationality: "Egypt",
    position: "Forward",
    statistics: { Overall: 89, Pace: 89, Shooting: 87, Passing: 82, Dribbling: 88, Defending: 45, Physical: 76 }
  },
  {
    id: 9,
    name: "Bukayo Saka",
    club: "Arsenal",
    nationality: "England",
    position: "Forward",
    statistics: { Overall: 87, Pace: 86, Shooting: 81, Passing: 82, Dribbling: 87, Defending: 45, Physical: 68 }
  },
  {
    id: 10,
    name: "Rodri",
    club: "Manchester City",
    nationality: "Spain",
    position: "Midfielder",
    statistics: { Overall: 90, Pace: 66, Shooting: 73, Passing: 86, Dribbling: 80, Defending: 87, Physical: 85 }
  },
  {
    id: 11,
    name: "Lamine Yamal",
    club: "Barcelona",
    nationality: "Spain",
    position: "Forward",
    statistics: { Overall: 82, Pace: 85, Shooting: 78, Passing: 79, Dribbling: 90, Defending: 25, Physical: 55 }
  },
  {
    id: 12,
    name: "Bernardo Silva",
    club: "Manchester City",
    nationality: "Portugal",
    position: "Midfielder",
    statistics: { Overall: 88, Pace: 69, Shooting: 78, Passing: 86, Dribbling: 92, Defending: 70, Physical: 66 }
  },
  {
    id: 13,
    name: "Alphonso Davies",
    club: "Bayern München",
    nationality: "Canada",
    position: "Defender",
    statistics: { Overall: 83, Pace: 95, Shooting: 68, Passing: 77, Dribbling: 84, Defending: 74, Physical: 77 }
  },
  {
    id: 14,
    name: "William Saliba",
    club: "Arsenal",
    nationality: "France",
    position: "Defender",
    statistics: { Overall: 86, Pace: 82, Shooting: 30, Passing: 72, Dribbling: 70, Defending: 87, Physical: 84 }
  },
  {
    id: 15,
    name: "Thibaut Courtois",
    club: "Real Madrid",
    nationality: "Belgium",
    position: "Goalkeeper",
    statistics: { Overall: 90, Pace: 85, Shooting: 89, Passing: 76, Dribbling: 88, Defending: 46, Physical: 90 }
  },
  {
    id: 16,
    name: "Nicolò Barella",
    club: "Inter",
    nationality: "Italy",
    position: "Midfielder",
    statistics: { Overall: 87, Pace: 78, Shooting: 76, Passing: 83, Dribbling: 84, Defending: 77, Physical: 81 }
  },
  {
    id: 17,
    name: "Achraf Hakimi",
    club: "Paris Saint-Germain",
    nationality: "Morocco",
    position: "Defender",
    statistics: { Overall: 84, Pace: 92, Shooting: 75, Passing: 80, Dribbling: 83, Defending: 75, Physical: 78 }
  },
  {
    id: 18,
    name: "Florian Wirtz",
    club: "Bayer Leverkusen",
    nationality: "Germany",
    position: "Midfielder",
    statistics: { Overall: 87, Pace: 81, Shooting: 78, Passing: 86, Dribbling: 89, Defending: 50, Physical: 60 }
  },
  {
    id: 19,
    name: "Rafael Leão",
    club: "Milan",
    nationality: "Portugal",
    position: "Forward",
    statistics: { Overall: 86, Pace: 93, Shooting: 79, Passing: 75, Dribbling: 87, Defending: 27, Physical: 77 }
  },
  {
    id: 20,
    name: "Lautaro Martínez",
    club: "Inter",
    nationality: "Argentina",
    position: "Forward",
    statistics: { Overall: 87, Pace: 80, Shooting: 86, Passing: 72, Dribbling: 84, Defending: 48, Physical: 85 }
  },
  {
    id: 21,
    name: "Federico Valverde",
    club: "Real Madrid",
    nationality: "Uruguay",
    position: "Midfielder",
    statistics: { Overall: 88, Pace: 88, Shooting: 82, Passing: 84, Dribbling: 82, Defending: 78, Physical: 82 }
  }
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) => {
  database.push(player);
};

export const deletePlayer = async (id: number) => {
  const index = database.findIndex((player) => player.id === id);
  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }
  return false;
};

export const findAndUpdatePlayer = async (id: number, statistics: StatisticsModel): Promise<PlayerModel | undefined> => {
  const playerIndex = database.findIndex((player) => player.id === id);
  if (playerIndex !== -1) {
    database[playerIndex].statistics = statistics;

  }
  return database[playerIndex];
};