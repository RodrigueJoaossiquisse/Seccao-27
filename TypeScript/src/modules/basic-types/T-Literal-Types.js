let currentLog = 'info';
currentLog = 'warn'; // OK
export function logger(type, message) {
    switch (type) {
        case 'info':
            console.log(`INFO: ${message}`);
            break;
        case 'warn':
            console.warn(`WARN: ${message}`);
            break;
        case 'error':
            console.error(`ERROR: ${message}`);
            break;
        default:
            
            console.log(`Unknown log type: ${type}`);
    }
}
logger('info', 'Sistema iniciado');
logger(currentLog, 'Atenção aos logs');
