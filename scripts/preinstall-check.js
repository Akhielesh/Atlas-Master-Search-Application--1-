#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Disallowed licenses that should block installation
const DISALLOWED_LICENSES = [
  'AGPL-3.0',
  'AGPL-3.0-only',
  'AGPL-3.0-or-later',
  'GPL-2.0',
  'GPL-3.0',
  'LGPL-2.1',
  'LGPL-3.0',
  'MPL-1.1',
  'MPL-2.0',
  'CC-BY-NC-4.0',
  'CC-BY-NC-SA-4.0'
];

// Check if running in CI environment
const isCI = process.env.CI || process.env.NODE_ENV === 'production';

if (isCI) {
  console.log('🔒 CI environment detected - running security checks...');
  
  // Check for suspicious files
  const suspiciousFiles = [
    '.env',
    '.env.local',
    '.env.production',
    'secrets.json',
    'config.json'
  ];
  
  suspiciousFiles.forEach(file => {
    if (fs.existsSync(file)) {
      console.error(`❌ Security risk: ${file} found in repository`);
      process.exit(1);
    }
  });
  
  console.log('✅ Preinstall security checks passed');
}
