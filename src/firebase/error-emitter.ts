'use client';

import { EventEmitter } from 'events';

/**
 * A central error emitter for Firebase-related errors, 
 * primarily used to surface rich, contextual security rule denials.
 */
export const errorEmitter = new EventEmitter();
