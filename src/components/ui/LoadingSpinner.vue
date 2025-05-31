<script setup lang="ts">
/**
 * LoadingSpinner component displays a spinner during loading states
 *
 * Props:
 * - size: Size of the spinner (small, medium, large)
 * - color: Color of the spinner (primary, secondary, light, dark)
 */
import { computed } from 'vue';

interface Props {
	size?: 'small' | 'medium' | 'large';
	color?: 'primary' | 'secondary' | 'light' | 'dark';
}

// Default props with sensible defaults
const props = withDefaults(defineProps<Props>(), {
	size: 'medium',
	color: 'primary',
});

// Computed classes based on props
const spinnerClasses = computed(() => {
	return {
		[`spinner--${props.size}`]: true,
		[`spinner--${props.color}`]: true,
	};
});
</script>

<template>
	<div class="spinner-container">
		<div class="spinner" :class="spinnerClasses" aria-label="Loading">
			<div class="spinner__circle"></div>
		</div>
	</div>
</template>

<style scoped>
.spinner-container {
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 1rem;
}

.spinner {
	position: relative;
	display: inline-block;
	border-radius: 50%;
}

.spinner__circle {
	border-radius: 50%;
	border: 3px solid transparent;
	animation: spin 1s linear infinite;
}

/* Size variants */
.spinner--small {
	width: 24px;
	height: 24px;
}

.spinner--small .spinner__circle {
	border-width: 2px;
}

.spinner--medium {
	width: 40px;
	height: 40px;
}

.spinner--medium .spinner__circle {
	border-width: 3px;
}

.spinner--large {
	width: 64px;
	height: 64px;
}

.spinner--large .spinner__circle {
	border-width: 4px;
}

/* Color variants */
.spinner--primary .spinner__circle {
	border-top-color: #4f46e5;
}

.spinner--secondary .spinner__circle {
	border-top-color: #6b7280;
}

.spinner--light .spinner__circle {
	border-top-color: #e5e7eb;
}

.spinner--dark .spinner__circle {
	border-top-color: #1f2937;
}

@keyframes spin {
	0% {
		transform: rotate(0deg);
	}
	100% {
		transform: rotate(360deg);
	}
}
</style>
