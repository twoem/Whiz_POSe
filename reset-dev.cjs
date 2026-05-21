const fs = require('fs');
const path = require('path');
const os = require('os');

/**
 * Development Reset Script.
 * Wipes the Whiz POS configuration directories for all modes to force a fresh start.
 */

const appNames = ['whiz-pos', 'whiz-pos-server', 'whiz-pos-outlet'];

appNames.forEach(appName => {
    let dataPath;
    if (process.platform === 'win32') {
        dataPath = path.join(process.env.PROGRAMDATA || 'C:\\ProgramData', appName);
    } else if (process.platform === 'darwin') {
        dataPath = path.join(os.homedir(), 'Library', 'Application Support', appName);
    } else {
        dataPath = path.join(os.homedir(), '.config', appName);
    }

    if (fs.existsSync(dataPath)) {
        console.log(`[Reset] Wiping data directory: ${dataPath}`);
        try {
            fs.rmSync(dataPath, { recursive: true, force: true });
            console.log(`[Reset] Successfully wiped ${appName}.`);
        } catch (err) {
            console.error(`[Reset] Failed to wipe ${appName}:`, err.message);
        }
    } else {
        console.log(`[Reset] Directory not found (already clean): ${dataPath}`);
    }
});

console.log('[Reset] Development environment cleared.');
