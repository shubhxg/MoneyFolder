/** Short, sortable, collision-resistant id (time + randomness). */
export const createId = (): string => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
