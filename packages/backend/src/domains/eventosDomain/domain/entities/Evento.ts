import { EventoPayloadMap } from "../types/eventPayload";
import { v7 as uuid } from "uuid";

export class Evento {
	readonly #aggregateId: string;
	readonly #tipo: keyof EventoPayloadMap;
	readonly #payload: unknown;
	readonly #timestamp: number;
	readonly #id: string;

	private constructor(props: {
		aggregateId: string;
		tipo: keyof EventoPayloadMap;
		payload: unknown;
		timestamp: number;
		id: string;
	}) {
		this.#aggregateId = props.aggregateId;
		this.#tipo = props.tipo;
		this.#payload = props.payload;
		this.#timestamp = props.timestamp;
		this.#id = props.id;
	}

	get aggregateId() { return this.#aggregateId; }
	get tipo() { return this.#tipo; }
	get payload() { return this.#payload; }
	get timestamp() { return this.#timestamp; }
	get id() { return this.#id; }

	static crear<T extends keyof EventoPayloadMap>(props: {
		aggregateId: string;
		tipo: T;
		payload: EventoPayloadMap[T];
	}) {
		return new Evento({
			...props,
			timestamp: Date.now(),
			id: uuid(),
		});
	}
}