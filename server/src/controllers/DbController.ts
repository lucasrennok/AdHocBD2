import { Request, Response } from 'express';
import db from '../database/connections';

export default class DbController {
  async dbSearch(request: Request, response: Response) {
    try {
      const body = request.body;

      // Mantém apenas os filtros preenchidos (ignora campos nulos/vazios)
      const filtros = Array.isArray(body.filtros)
        ? body.filtros.filter((obj: any) => {
            for (const key in obj) {
              if (obj[key] === null || obj[key] === '') return false;
            }
            return true;
          })
        : [];

      const query = await db
        .select(body.selections)
        .from('league')
        .fullOuterJoin('team', 'league.id_liga', 'team.liga_time')
        .fullOuterJoin('player', 'team.id_time', 'player.id_time_jogador')
        .fullOuterJoin('game', 'team.id_time', 'game.time_casa')
        .where(function (this: any) {
          filtros.forEach((item: any) => {
            if (Object.keys(item).length !== 0) {
              this.where(item.selection, item.comparator, item.constraint);
            }
          });
        })
        .distinct();

      return response.status(200).json({ return: query });
    } catch (err) {
      console.error('Erro na busca do relatório:', err);
      return response
        .status(500)
        .json({ error: 'Falha ao consultar o banco de dados.' });
    }
  }
}
