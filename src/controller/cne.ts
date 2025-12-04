import { Request, Response } from "express";
import axios, { AxiosError } from "axios";

export class cneController {
  static getCNE = async (req: Request, res: Response) => {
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

      const response = await axios.post(
        "https://resultadosgenerales2025-api.cne.hn/esc/v1/presentacion-resultados",
        payload,

        {
          headers: {
            "Content-Type": "application/json",
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36",
          },
          timeout: 20000, // evita quedarse colgado si la API no responde
        }
      );

      return res.json(response.data);
    } catch (error) {
      // Identificar si es error de Axios
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;

        console.error(
          "Axios error:",
          axiosError.response?.data || axiosError.message
        );

        return res.status(axiosError.response?.status || 500).json({
          message: "Error al comunicarse con la API del CNE",
          details: axiosError.response?.data || axiosError.message,
        });
      }

      // Error desconocido
      console.error("Unexpected error:", error);

      return res.status(500).json({
        message: "Error interno del servidor",
      });
    }
  };
}
