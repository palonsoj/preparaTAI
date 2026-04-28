import { Evento } from '../../../domain/entities/Evento';
import { IEventoRepository } from '../../../domain/repositories/syncEvent.repository';
import { EventoPayloadMap } from '../../../domain/types/eventPayload';
import { IEventDocument } from '../interfaces/eventDocument.interface';
import EventoModel from '../schemas/evento.schema';

export class EventoMongoDBRepository implements IEventoRepository {
	async guardarEvento(evento: Evento): Promise<void> {
		const doc = this.#toModel(evento);
		await EventoModel.create(doc);
	}

	async cargarEventos(): Promise<Evento[]> {
		const docs = await EventoModel
		.find({ sincronizado: false })
		.sort({ createdAt: 1 });

		return docs.map(this.#toDomain);
	}

	#toModel(evento: Evento): IEventDocument {
		return {
			eventId: evento.id,
			aggregateId: evento.aggregateId,
			tipo: evento.tipo,
			payload: evento.payload,
			createdAt: new Date(),
			sincronizado: false,
			intentos: 0,
		};
	}

	#toDomain(doc: IEventDocument): Evento {
		return Evento.crear({
			aggregateId: doc.aggregateId,
			tipo: doc.tipo as keyof EventoPayloadMap,
			payload: doc.payload,
		});
	}
}
