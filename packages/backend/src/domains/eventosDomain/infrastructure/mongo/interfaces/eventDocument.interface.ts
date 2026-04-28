export interface IEventDocument {
	eventId: string;
	aggregateId: string;
	tipo: string;
	payload: any;
	createdAt: Date;
	sincronizado: boolean;
	intentos: number;
}

