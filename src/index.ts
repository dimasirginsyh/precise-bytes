const UNITS = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
const K = 1000;
const LOG_K = Math.log(K);
const K_POWERS = [1, 1000, 1000000, 1000000000, 1000000000000, 1000000000000000, 1000000000000000000, 1000000000000000000000, 1000000000000000000000000];

/**
 * Optimized byte converter:
 * - Constant extraction
 * - Pre-calculated log base
 * - Cached power values for standard units
 * - O(1) performance
 */
export const humanBytes = (bytes: number, decimals: number = 2): string => {
    if (bytes <= 0 || !Number.isFinite(bytes)) return '0 Bytes';
    if (bytes < K) return `${bytes} Bytes`;

    const dm = Math.max(0, decimals);
    const i = Math.floor(Math.log(bytes) / LOG_K);
    const unitIdx = i < 9 ? i : 8;

    const value = (bytes / K_POWERS[unitIdx]).toFixed(dm);
    return `${Number.parseFloat(value)} ${UNITS[unitIdx]}`;
};