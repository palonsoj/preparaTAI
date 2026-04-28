import { CodigoVo } from "../../../../../src/shared/domains/valueObjects/codigo.vo";
import { RespuestaVo } from "../../../preguntasDomain/domain/valueObjects/RespuestaVo";

export type EventoPayloadMap = {
	UPDATE_ENUNCIADO: { enunciado: string };
	UPDATE_CODIGO: { codigo: string };
	ADD_RESPUESTA: { respuestaId: string; texto: string };
	UPDATE_RESPUESTA: { respuestaId: string; texto: string };
	REMOVE_RESPUESTA: { respuestaId: string };
	UPDATE_ESTADO: { estado: string };
	UPDATE_PREGUNTA: {
		cambios: {
			enunciado?: string;
			codigo?: CodigoVo;
			estado?: string;
			respuestas?: RespuestaVo[];
		};
	};
};
