#!/usr/bin/env python3
"""Generate markdown reports by debt type with subtype breakdown."""

import json
import os
import re
from collections import defaultdict
from datetime import datetime

def extract_subtype(item):
    """Extract subtype from debt item description."""
    desc = (item.get('description') or '').lower()
    t = item['type']
    
    if t == 'ARCHITECTURAL':
        if 'function has' in desc and 'lines' in desc:
            return 'LONG_FUNCTION'
        if 'file has' in desc or 'file exceeds' in desc or '>2000' in desc:
            return 'GOD_FILE'
        if 'foreign key' in desc or 'legacy table' in desc:
            return 'SCHEMA_DEBT'
        if 'coupling' in desc or 'import' in desc:
            return 'TIGHT_COUPLING'
        if 'layer' in desc or 'circular' in desc:
            return 'LAYERING_VIOLATION'
        if 'entry point' in desc:
            return 'LONG_FUNCTION'
        return 'OTHER'
    
    elif t == 'PERFORMANCE':
        if 'n+1' in desc or ('loop' in desc and 'query' in desc):
            return 'N_PLUS_ONE'
        if 'unbounded' in desc or 'no limit' in desc:
            return 'UNBOUNDED_QUERY'
        if 'sync' in desc and 'async' in desc:
            return 'SYNC_IN_ASYNC'
        if 'memory' in desc or 'leak' in desc:
            return 'MEMORY_LEAK'
        if 'cache' in desc:
            return 'MISSING_CACHE'
        if 'await' in desc or 'async' in desc:
            return 'ASYNC_ISSUE'
        return 'OTHER'
    
    elif t == 'SECURITY':
        if 'sql' in desc or 'query' in desc and 'string' in desc:
            return 'SQL_INJECTION'
        if 'secret' in desc or 'hardcoded' in desc or 'password' in desc or 'api_key' in desc:
            return 'HARDCODED_SECRET'
        if 'xss' in desc or 'dangerously' in desc:
            return 'XSS_RISK'
        if 'eval' in desc or 'exec(' in desc:
            return 'DANGEROUS_EVAL'
        if 'crypto' in desc or 'md5' in desc or 'sha1' in desc:
            return 'WEAK_CRYPTO'
        if 'random' in desc:
            return 'INSECURE_RANDOM'
        if 'shell' in desc or 'command' in desc:
            return 'SHELL_INJECTION'
        if ': any' in desc or 'type safety' in desc or 'any type' in desc:
            return 'TYPE_SAFETY'
        return 'OTHER'
    
    elif t == 'MAINTAINABILITY':
        if 'cognitive' in desc or 'complexity' in desc:
            return 'HIGH_COMPLEXITY'
        if 'duplicate' in desc:
            return 'DUPLICATE_CODE'
        if 'magic' in desc:
            return 'MAGIC_NUMBER'
        if 'dead' in desc or 'unused' in desc or 'unreachable' in desc:
            return 'DEAD_CODE'
        if 'naming' in desc or 'convention' in desc:
            return 'NAMING_VIOLATION'
        if 'nested' in desc or 'depth' in desc:
            return 'DEEP_NESTING'
        return 'OTHER'
    
    elif t == 'TESTING':
        if 'coverage' in desc or 'untested' in desc or 'no test' in desc:
            return 'LOW_COVERAGE'
        if 'brittle' in desc or 'flaky' in desc:
            return 'BRITTLE_TEST'
        if 'mock' in desc:
            return 'MISSING_MOCK'
        if 'missing test' in desc:
            return 'MISSING_TEST'
        return 'OTHER'
    
    elif t == 'DOCUMENTATION':
        if 'jsdoc' in desc or 'tsdoc' in desc:
            return 'MISSING_JSDOC'
        if 'docstring' in desc:
            return 'MISSING_DOCSTRING'
        if 'comment' in desc:
            return 'MISSING_COMMENT'
        if 'readme' in desc:
            return 'MISSING_README'
        if 'exported' in desc or 'public' in desc:
            return 'MISSING_DOCSTRING'
        return 'OTHER'
    
    return 'OTHER'


def severity_order(sev):
    """Return sort order for severity."""
    return {'CRITICAL': 0, 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3, 'INFO': 4}.get(sev, 5)


def severity_badge(sev):
    """Return severity as a badge."""
    badges = {
        'CRITICAL': '🔴 CRITICAL',
        'HIGH': '🟠 HIGH',
        'MEDIUM': '🟡 MEDIUM',
        'LOW': '🟢 LOW'
    }
    return badges.get(sev, sev)


def get_module(filepath):
    """Extract module/directory from filepath."""
    fp = filepath.replace('\\', '/').replace('C:/Dev/SMMS/', '')
    parts = fp.split('/')
    if len(parts) >= 2:
        return '/'.join(parts[:2])
    return parts[0] if parts else 'root'


def clean_path(filepath):
    """Clean file path for display."""
    return filepath.replace('\\', '/').replace('C:/Dev/SMMS/', '')


def truncate(text, length=300):
    """Truncate text to specified length."""
    if len(text) <= length:
        return text
    return text[:length-3] + '...'


def main():
    with open('debt-registry.json', 'r') as f:
        data = json.load(f)
    
    # Filter out FALSE_POSITIVE and RESOLVED items
    all_items = data['items']
    items = [i for i in all_items if i.get('status') not in ('FALSE_POSITIVE', 'RESOLVED')]
    print(f'Loaded {len(all_items)} items, {len(items)} active (excluding FALSE_POSITIVE/RESOLVED)')
    
    by_type = defaultdict(list)
    for item in items:
        by_type[item['type']].append(item)
    
    os.makedirs('reports/by-type', exist_ok=True)
    
    for debt_type, type_items in sorted(by_type.items()):
        by_subtype = defaultdict(list)
        for item in type_items:
            subtype = extract_subtype(item)
            by_subtype[subtype].append(item)
        
        filename = f'reports/by-type/{debt_type.lower()}-debt.md'
        with open(filename, 'w', encoding='utf-8') as f:
            # Header
            f.write(f'# {debt_type} Debt Report\n\n')
            f.write(f'**Generated:** {datetime.now().strftime("%Y-%m-%d %H:%M")} | ')
            f.write(f'**Total:** {len(type_items)} items\n\n')
            
            # Summary
            f.write('## 📊 Summary\n\n')
            f.write('| Subtype | Total | 🔴 Crit | 🟠 High | 🟡 Med | 🟢 Low |\n')
            f.write('|:--------|------:|--------:|--------:|-------:|-------:|\n')
            
            for subtype, sub_items in sorted(by_subtype.items(), key=lambda x: -len(x[1])):
                crit = sum(1 for i in sub_items if i['severity'] == 'CRITICAL')
                high = sum(1 for i in sub_items if i['severity'] == 'HIGH')
                med = sum(1 for i in sub_items if i['severity'] == 'MEDIUM')
                low = sum(1 for i in sub_items if i['severity'] == 'LOW')
                anchor = subtype.lower().replace('_', '-')
                f.write(f'| [{subtype}](#{anchor}) | {len(sub_items)} | {crit} | {high} | {med} | {low} |\n')
            
            f.write('\n---\n\n')
            
            # Details by subtype
            for subtype, sub_items in sorted(by_subtype.items(), key=lambda x: -len(x[1])):
                anchor = subtype.lower().replace('_', '-')
                f.write(f'<a id="{anchor}"></a>\n\n')
                f.write(f'## {subtype}\n\n')
                
                # Group by module
                by_module = defaultdict(list)
                for item in sub_items:
                    module = get_module(item['file'])
                    by_module[module].append(item)
                
                for module, mod_items in sorted(by_module.items()):
                    f.write(f'### {module}\n\n')
                    f.write('| Sev | File | Line | Issue |\n')
                    f.write('|:---:|:-----|-----:|:------|\n')
                    
                    sorted_items = sorted(mod_items, key=lambda x: (
                        severity_order(x['severity']),
                        x['file'],
                        x.get('startLine', 0)
                    ))
                    
                    for item in sorted_items:
                        sev = item['severity']
                        sev_icon = {'CRITICAL': '🔴', 'HIGH': '🟠', 'MEDIUM': '🟡', 'LOW': '🟢'}.get(sev, '⚪')
                        file_short = clean_path(item['file']).replace(module + '/', '')
                        line = item.get('startLine', '-')
                        desc = truncate((item.get('description') or '').replace('|', '/').replace('\n', ' '), 300)
                        f.write(f'| {sev_icon} | `{file_short}` | {line} | {desc} |\n')
                    
                    f.write('\n')
                
                f.write('\n---\n\n')
        
        subtype_counts = {k: len(v) for k, v in by_subtype.items()}
        print(f'{filename}: {len(type_items)} items')
        for st, cnt in sorted(subtype_counts.items(), key=lambda x: -x[1]):
            print(f'  - {st}: {cnt}')
    
    print('\n✅ Done!')


if __name__ == '__main__':
    main()

