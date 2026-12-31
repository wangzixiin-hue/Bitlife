import React from 'react';
import { motion } from 'framer-motion';
import { Character, LifeEvent } from '../types/game';
import { getChoicePreview } from '../engine/choicePreview';

interface Props {
  event: LifeEvent;
  character: Character;
  onChoose: (choiceId: string) => void;
}

export const EventModal: React.FC<Props> = ({ event, character, onChoose }) => {
  return (
    <div className="modal-backdrop">
      <motion.div
        className="modal-card"
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span className="row-badge blue">{event.category}</span>
          <span style={{ fontSize: 11, color: '#8f9bb3', fontWeight: 700 }}>Kejadian Kehidupan</span>
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>{event.title}</h2>
        <p style={{ fontSize: 14, color: '#d5dce7', lineHeight: 1.5, marginBottom: 14 }}>
          {event.description}
        </p>
        <div style={{ fontSize: 12, color: '#8f9bb3', fontWeight: 700, marginBottom: 4 }}>
          Apa pilihanmu? (Pintasan keyboard: 1–{event.choices.length})
        </div>
        {event.choices.map((ch, idx) => {
          const preview = getChoicePreview(ch, character);
          return (
            <button
              key={ch.id}
              className="choice-btn"
              disabled={!preview.isAffordable}
              style={{
                opacity: preview.isAffordable ? 1 : 0.45,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                textAlign: 'left',
              }}
              onClick={() => onChoose(ch.id)}
            >
              <span>
                {idx + 1}. {ch.label}
                {ch.successChance !== undefined ? ` (${ch.successChance}%)` : ''}
              </span>
              {preview.costLabel && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '3px 8px',
                    borderRadius: 999,
                    background: preview.cashDelta >= 0 ? 'rgba(16,185,129,0.28)' : 'rgba(244,63,94,0.28)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {preview.costLabel}
                </span>
              )}
            </button>
          );
        })}
      </motion.div>
    </div>
  );
};
