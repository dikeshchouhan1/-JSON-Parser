export function tryParseJSON(text) {
try {
const parsed = JSON.parse(text);
return { ok: true, parsed };
} catch (err) {
return { ok: false, error: err.message };
}
}


export function downloadFile(filename, content) {
const blob = new Blob([content], { type: 'application/json' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = filename;
a.click();
URL.revokeObjectURL(url);
}