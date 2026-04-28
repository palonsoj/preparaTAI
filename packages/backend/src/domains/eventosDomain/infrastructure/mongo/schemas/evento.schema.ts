import { Schema, model } from "mongoose";

const EventoSchema = new Schema(
  {
    eventId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    aggregateId: {
      type: String,
      required: true,
      index: true,
    },

    tipo: {
      type: String,
      required: true,
      index: true,
    },

    payload: {
      type: Schema.Types.Mixed,
      required: true,
    },

    version: {
      type: Number,
      required: false,
    },

    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },

    // 🔥 clave para sync
    sincronizado: {
      type: Boolean,
      default: false,
      index: true,
    },

    intentos: {
      type: Number,
      default: 0,
    },

    ultimoError: {
      type: String,
      required: false,
    },

    origen: {
      type: String,
      required: true, // nodo A, nodo B, etc.
    }
  },
  {
    versionKey: false,
  }
);

// Índices importantes
EventoSchema.index({ sincronizado: 1, createdAt: 1 });
EventoSchema.index({ aggregateId: 1, createdAt: 1 });

const EventoModel = model("Evento", EventoSchema);
export default EventoModel;