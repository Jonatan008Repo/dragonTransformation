import electronDefault from 'electron';
console.log('typeof electronDefault:', typeof electronDefault);
if (typeof electronDefault === 'object' && electronDefault !== null) {
  console.log('keys:', Object.keys(electronDefault).slice(0, 10));
  console.log('has app:', !!electronDefault.app);
}
setTimeout(() => process.exit(0), 300);
