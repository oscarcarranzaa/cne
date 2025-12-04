import { CNETYPE } from "../types/types";
import axios, { get } from "axios";
import { prisma } from "../lib/dbprisma";
import { RedisClient } from "../sevices/redis";
import dayjs from "dayjs";

export class cneHistoryController {
  static addHistory = async () => {
    try {
      const payload = {
        codigos: [],
        tipco: "01",
        depto: "00",
        comuna: "00",
        mcpio: "000",
        zona: "",
        pesto: "",
        mesa: 0,
      };

      const response = await axios.post<CNETYPE>(
        "https://resultadosgenerales2025-api.cne.hn/esc/v1/presentacion-resultados",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36",
          },
          timeout: 20000,
        }
      );

      const candidates = response.data.candidatos;
      const fechaCorte = response.data.fecha_corte;

      let getAllVotos = null;
      let getPrevVotos = null;
      const date = dayjs().toISOString();
      try {
        getAllVotos = candidates.reduce(
          (acc, candidate) => acc + candidate.votos,
          0
        );
        getPrevVotos = await RedisClient.get("cne_votos");

        await RedisClient.set("cne_votos", getAllVotos);
      } catch (err) {
        console.error("Redis error:", err);
      }

      const porcentajeDeCambio = candidates.map((candidate, index) => ({
        parpo_id_int: candidate.parpo_id_int,
        porcentaje: getPercent100(candidates.map((c) => c.votos))[index],
      }));

      function getPercent100(votos: number[]) {
        const total = votos.reduce((acc, val) => acc + val, 0);
        return votos.map((voto) => (total === 0 ? 0 : (voto / total) * 100));
      }
      console.log({ getAllVotos, getPrevVotos });
      if (getPrevVotos !== getAllVotos.toString()) {
        for (const candidate of candidates) {
          try {
            const getLastRecord = await RedisClient.get(
              `cne_latest_history_${candidate.parpo_id_int}`
            );
            let votosPrevios = getLastRecord
              ? JSON.parse(getLastRecord).votos
              : 0;

            await prisma.candidatos.update({
              where: { id: candidate.parpo_id_int },
              data: {
                votos: candidate.votos,
              },
            });
            await prisma.historial_votos.create({
              data: {
                candidato_id: candidate.parpo_id_int,
                fecha: date,
                votos_actuales: candidate.votos,
                votos_anteriores: votosPrevios,
                porcentaje_total:
                  porcentajeDeCambio.find(
                    (p) => p.parpo_id_int === candidate.parpo_id_int
                  )?.porcentaje || 0,
                porcentaje_anteriores:
                  votosPrevios === 0
                    ? 0
                    : (votosPrevios / (votosPrevios + candidate.votos)) * 100,
                porcentaje_cambio:
                  votosPrevios === 0
                    ? 0
                    : ((candidate.votos - votosPrevios) / votosPrevios) * 100,
                votos_diferencia: candidate.votos - votosPrevios,
              },
            });
          } catch (err) {
            console.error(
              `Error procesando candidato ${candidate.parpo_id_int}:`,
              err
            );
          }
        }
      }

      for (const candidate of candidates) {
        try {
          await RedisClient.set(
            `cne_latest_history_${candidate.parpo_id_int}`,
            JSON.stringify(candidate)
          );
        } catch (err) {
          console.error(
            `Error guardando en Redis candidato ${candidate.parpo_id_int}:`,
            err
          );
        }
      }

      return true;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Axios error:", error.message, error.response?.data);
      } else {
        console.error("Unexpected error:", error);
      }
      return false;
    }
  };
}
