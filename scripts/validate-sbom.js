#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Disallowed licenses
const DISALLOWED_LICENSES = [
  'AGPL-3.0', 'AGPL-3.0-only', 'AGPL-3.0-or-later',
  'GPL-2.0', 'GPL-3.0', 'LGPL-2.1', 'LGPL-3.0',
  'MPL-1.1', 'MPL-2.0', 'CC-BY-NC-4.0', 'CC-BY-NC-SA-4.0'
];

// Allowed licenses
const ALLOWED_LICENSES = [
  'MIT', 'Apache-2.0', 'BSD-2-Clause', 'BSD-3-Clause',
  'ISC', 'CC0-1.0', 'CC-BY-4.0', 'CC-BY-SA-4.0',
  'Unlicense', 'WTFPL', 'Zlib'
];

function validateSBOM() {
  try {
    const sbomPath = path.join(process.cwd(), 'sbom.json');
    
    if (!fs.existsSync(sbomPath)) {
      console.error('❌ SBOM file not found. Run: npm run sbom:generate');
      process.exit(1);
    }
    
    const sbom = JSON.parse(fs.readFileSync(sbomPath, 'utf8'));
    const dependencies = sbom.dependencies || {};
    
    let hasDisallowedLicense = false;
    let licenseIssues = [];
    
    // Check each dependency
    Object.entries(dependencies).forEach(([name, dep]) => {
      if (dep.license && DISALLOWED_LICENSES.includes(dep.license)) {
        hasDisallowedLicense = true;
        licenseIssues.push(`${name}: ${dep.license}`);
      }
    });
    
    if (hasDisallowedLicense) {
      console.error('❌ Disallowed licenses found:');
      licenseIssues.forEach(issue => console.error(`   ${issue}`));
      console.error('\n🚫 Installation blocked due to license compliance issues');
      process.exit(1);
    }
    
    console.log('✅ SBOM validation passed - all licenses are compliant');
    
  } catch (error) {
    console.error('❌ SBOM validation failed:', error.message);
    process.exit(1);
  }
}

validateSBOM();
