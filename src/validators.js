export const isEmail = v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
export const isRequired = v => v.trim().length > 0;
