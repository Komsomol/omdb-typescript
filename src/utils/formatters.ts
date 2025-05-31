/**
 * Utility functions for formatting data
 */

/**
 * Format a date string to a more readable format
 * @param dateStr ISO date string
 * @returns Formatted date string
 */
export function formatDate(dateStr: string): string {
	if (!dateStr) return 'Unknown';

	const date = new Date(dateStr);
	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	}).format(date);
}

/**
 * Format a number to display as a rating with specified decimal places
 * @param value Number to format
 * @param decimals Number of decimal places
 * @returns Formatted rating string
 */
export function formatRating(
	value: number | undefined | null,
	decimals = 1
): string {
	if (value === undefined || value === null) return 'N/A';
	return value.toFixed(decimals);
}

/**
 * Truncate a string to a specific length and add ellipsis if needed
 * @param text Text to truncate
 * @param maxLength Maximum length before truncation
 * @returns Truncated string
 */
export function truncateText(text: string, maxLength: number): string {
	if (!text || text.length <= maxLength) return text;
	return `${text.slice(0, maxLength)}...`;
}

/**
 * Format a number as a friendly count (e.g., 1.2K, 3M)
 * @param count Number to format
 * @returns Formatted count string
 */
export function formatCount(count: number | undefined | null): string {
	if (count === undefined || count === null) return '0';

	if (count < 1000) return count.toString();
	if (count < 1000000) return `${(count / 1000).toFixed(1)}K`;
	return `${(count / 1000000).toFixed(1)}M`;
}
