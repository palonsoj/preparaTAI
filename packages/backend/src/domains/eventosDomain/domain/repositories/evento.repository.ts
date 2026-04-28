import { Evento } from "../entities/Evento";

export interface IEventoRepository {
	guardarEvento(evento: Evento): Promise<void>
	cargarEventos() :Promise<Evento[]>
}