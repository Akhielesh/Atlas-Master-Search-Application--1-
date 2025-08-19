# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Security Features

### 🔒 Quality Gates
- **Pre-install Security Checks**: Automated security validation before package installation
- **License Compliance**: Blocks disallowed licenses (AGPL, GPL, MPL, etc.)
- **SBOM Validation**: Software Bill of Materials generation and validation
- **Dependency Scanning**: Automated vulnerability detection

### 🛡️ Security Measures
- **Deterministic Installs**: Locked dependency versions for reproducible builds
- **Audit Integration**: Automated security audits on every build
- **License Whitelisting**: Only allows permissive licenses (MIT, Apache-2.0, BSD)
- **CI/CD Security**: Automated security checks in deployment pipeline

### 📋 Security Checklist
- [ ] No hardcoded secrets in code
- [ ] All dependencies are from trusted sources
- [ ] Regular security audits performed
- [ ] SBOM generated and validated
- [ ] License compliance verified
- [ ] Vulnerability scanning enabled

## Reporting a Vulnerability

### 🚨 How to Report
1. **DO NOT** create a public GitHub issue
2. **DO** email security@atlas-search.com
3. **DO** use our PGP key for sensitive reports
4. **DO** provide detailed reproduction steps

### 📧 Security Contact
- **Email**: security@atlas-search.com
- **PGP Key**: [security-pgp-key.asc](security-pgp-key.asc)
- **Response Time**: Within 24 hours
- **Disclosure Timeline**: 90 days after fix

### 🔍 What to Include
- Description of the vulnerability
- Steps to reproduce
- Potential impact assessment
- Suggested fix (if available)
- Your contact information

## Security Updates

### 📅 Update Schedule
- **Critical**: Within 24 hours
- **High**: Within 72 hours
- **Medium**: Within 1 week
- **Low**: Within 1 month

### 🔄 Update Process
1. Security team assesses vulnerability
2. Fix is developed and tested
3. Security advisory is published
4. Update is released with patch notes
5. CVE is requested if applicable

## Compliance

### 📋 Standards
- **OWASP Top 10**: All vulnerabilities addressed
- **CWE**: Common Weakness Enumeration compliance
- **NIST**: Cybersecurity Framework alignment
- **GDPR**: Data protection compliance

### 🏛️ Licensing
- **Allowed**: MIT, Apache-2.0, BSD, ISC, CC0
- **Blocked**: AGPL, GPL, LGPL, MPL, CC-BY-NC
- **Review Required**: Any license not explicitly allowed/blocked

## Security Tools

### 🛠️ Automated Scanning
- **npm audit**: Dependency vulnerability scanning
- **License Checker**: License compliance validation
- **SBOM Generator**: Software Bill of Materials
- **Pre-install Scripts**: Security validation hooks

### 🔍 Manual Testing
- **Penetration Testing**: Quarterly security assessments
- **Code Review**: Security-focused code review process
- **Dependency Review**: Manual dependency analysis
- **License Review**: Legal compliance verification

## Best Practices

### 💻 Development
- Use `npm ci` for deterministic installs
- Run `npm run security:audit` before commits
- Validate SBOM with `npm run sbom:validate`
- Check licenses with `npm run deps:audit`

### 🚀 Deployment
- Enable all quality gates in CI/CD
- Require security approval for major updates
- Generate and store SBOM artifacts
- Monitor for new vulnerabilities

### 🔐 Production
- Regular security updates
- Vulnerability monitoring
- Incident response plan
- Security training for team

---

**Last Updated**: December 2024  
**Security Team**: Atlas Security Team  
**Next Review**: January 2025
