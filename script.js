const navEntries = performance.getEntriesByType('navigation');
const isBackForward = navEntries.length > 0 && navEntries[0].type === 'back_forward';

if (event.persisted || isBackForward) {
  // Clear form or reload
};