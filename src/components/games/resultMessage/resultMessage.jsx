import React from 'react';
import { messageData } from './resultMessage.content.js';

export function ResultMessage({ result }) {
  return result !== "" && result !== null && result !== undefined ? (
    <p className={messageData.info}>{result}</p>
  ) : null;
}