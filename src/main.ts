/**
 * Main application entry point
 * Configures and initializes the Vue application
 */
import { createApp } from 'vue';
import App from './App.vue';

// Create Vue application instance
const app = createApp(App);

// Global error handler
app.config.errorHandler = (err, _instance, info) => {
	// Log to console in development
	console.error(`Error: ${err}`);
	console.error(`Info: ${info}`);

	// Here you could send errors to a monitoring service like Sentry
};

// Warning handler
app.config.warnHandler = (msg, _instance, trace) => {
	console.warn(`Warning: ${msg}`);
	console.warn(`Trace: ${trace}`);
};

// Performance tracking in development
if (import.meta.env.DEV) {
	app.config.performance = true;
}

// Mount the application
app.mount('#app');

console.log(`App running in ${import.meta.env.MODE} mode`);
