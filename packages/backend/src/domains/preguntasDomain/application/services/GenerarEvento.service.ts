import { CodigoVo } from "../../../../shared/domains/valueObjects/codigo.vo";
import { Evento } from "../../../eventosDomain/domain/entities/Evento";
import { IEventoRepository } from "../../../eventosDomain/domain/repositories/evento.repository";
import { Pregunta } from "../../domain/entities/Pregunta";
import { RespuestaVo } from "../../domain/valueObjects/RespuestaVo";
import { IEventoService } from "../signatures/eventoService.interface";

type CambiosPregunta = {
	enunciado?: string;
	codigo?: CodigoVo;
	estado?: string;
	categorias?: string[];
	respuestas?: RespuestaVo[];
};

export class GenerarEvento implements IEventoService{
	constructor(
		private readonly eventoRepository: IEventoRepository
	){}

	async generarEvento(preguntaSinActualizar: Pregunta, preguntaActualizada: Pregunta): Promise<void> {
		const dif: CambiosPregunta = {}

		if(preguntaSinActualizar.enunciado.enunciado !== preguntaActualizada.enunciado.enunciado)
			dif.enunciado = preguntaActualizada.enunciado.enunciado
		if(preguntaActualizada.enunciado.codigo && preguntaSinActualizar.enunciado.codigo !== preguntaActualizada.enunciado.codigo)
			dif.codigo = preguntaActualizada.enunciado.codigo
		if(preguntaSinActualizar.estado !== preguntaActualizada.estado)
			dif.estado = preguntaActualizada.estado
		
		if (JSON.stringify(preguntaSinActualizar.categorias) !== JSON.stringify(preguntaActualizada.categorias))
			dif.categorias = preguntaActualizada.categorias

		if (JSON.stringify(preguntaSinActualizar.respuestas) !== JSON.stringify(preguntaActualizada.respuestas))
			dif.respuestas = preguntaActualizada.respuestas

		if (Object.keys(dif).length === 0) return;

		const evento = Evento.crear({
			aggregateId: preguntaActualizada.idPregunta,
			tipo: "UPDATE_PREGUNTA",
			payload: { cambios: dif }
		})
		
		await this.eventoRepository.guardarEvento(evento)
	}
}
