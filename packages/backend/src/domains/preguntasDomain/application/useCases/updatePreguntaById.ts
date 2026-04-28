import { IPreguntaRepository } from "../../domain/repositories/preguntasRepository.interface";
import { IPreguntaDto } from "../dtos/pregunta.dto";
import { MapsPregunta } from "../mappers/mapDtoToEntityPregunta.mapper";
import { IEventoService } from "../signatures/eventoService.interface";
import { IUpdatePreguntaById } from "../signatures/updatePreguntaById.interface";

export class UpdatePreguntaById implements IUpdatePreguntaById {
	constructor(
		private readonly preguntaRepository: IPreguntaRepository,
		private readonly eventoService: IEventoService
	){};

	async exec(preguntaDto: IPreguntaDto): Promise<IPreguntaDto> {
		const pregunta = await this.preguntaRepository.getPreguntaById(preguntaDto.id);
		const preguntaSinActualizar = pregunta;
		const preguntaActualizadaEntity = MapsPregunta.toEntity(preguntaDto)
		pregunta.actualizaPregunta(preguntaActualizadaEntity)
		const preguntaActualizada = await this.preguntaRepository.updatePregunta(pregunta);

		await this.eventoService.generarEvento(preguntaSinActualizar, preguntaActualizada);

		return MapsPregunta.toDto(preguntaActualizada)
	}
}