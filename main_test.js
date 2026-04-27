console.log('process.type:', process.type);
console.log('versions.electron:', process.versions.electron);
const e = require('electron');
console.log('typeof electron:', typeof e);
if (typeof e === 'object' && e !== null) console.log('has app:', !!e.app);
setTimeout(() => process.exit(0), 300);
