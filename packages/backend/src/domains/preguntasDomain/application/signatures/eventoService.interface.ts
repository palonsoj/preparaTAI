import { Pregunta } from "../../domain/entities/Pregunta";

export interface IEventoService {
	generarEvento(preguntaSinActualizar: Pregunta, preguntaActualizada: Pregunta): Promise<void>
}