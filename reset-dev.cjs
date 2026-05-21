const path = require('path');
const fs = require('fs');
const os = require('os');

// We need to find where the app data is stored.
// Replicating the logic from electron.cjs
let baseDataPath;
const appName = 'whiz-pos';

if (process.platform === 'win32') {
    const commonAppData = process.env.PROGRAMDATA || 'C:\\ProgramData';
    baseDataPath = path.join(commonAppData, appName);
} else {
    // On non-windows, it usually goes to ~/Library/Application Support/whiz-pos or ~/.config/whiz-pos
    // For simplicity in this script, let's look at common locations or use a simple fallback
    baseDataPath = path.join(os.homedir(), '.config', appName);
    if (!fs.existsSync(baseDataPath)) {
        baseDataPath = path.join(os.homedir(), 'Library', 'Application Support', appName);
    }
}

console.log(`Attempting to reset dev environment at: ${baseDataPath}`);

if (fs.existsSync(baseDataPath)) {
    try {
        fs.rmSync(baseDataPath, { recursive: true, force: true });
        console.log('Successfully wiped configuration directory.');
    } catch (err) {
        console.error(`Failed to wipe directory: ${err.message}`);
    }
} else {
    console.log('Configuration directory not found. Already in a clean state.');
}
