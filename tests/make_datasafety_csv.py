import csv
src = r'C:\Users\konta\AppData\Local\Temp\opencode\dlsample\data_safety_sample.csv'
dst = r'C:\Users\konta\AppData\Local\Temp\opencode\data_safety_answers.csv'
rows = list(csv.DictReader(open(src, encoding='utf-8-sig')))
fields = list(rows[0].keys())
for r in rows:
    r['Response value'] = ''

selected_types = ['PSL_APPROX_LOCATION', 'PSL_CRASH_LOGS', 'PSL_PERFORMANCE_DIAGNOSTICS', 'PSL_USER_INTERACTION', 'PSL_DEVICE_ID']
usage_purposes = {'PSL_ANALYTICS', 'PSL_FRAUD_PREVENTION_SECURITY', 'PSL_ADVERTISING'}
for r in rows:
    q = r['Question ID (machine readable)']
    a = r['Response ID (machine readable)']
    if q == 'PSL_DATA_COLLECTION_COLLECTS_PERSONAL_DATA':
        r['Response value'] = 'true'
    elif q == 'PSL_DATA_COLLECTION_ENCRYPTED_IN_TRANSIT':
        r['Response value'] = 'true'
    elif q == 'PSL_SUPPORTED_ACCOUNT_CREATION_METHODS' and a == 'PSL_ACM_NONE':
        r['Response value'] = 'true'
    elif q == 'PSL_SUPPORT_DATA_DELETION_BY_USER' and a == 'DATA_DELETION_NO':
        r['Response value'] = 'true'
    elif q == 'PSL_HAS_OUTSIDE_APP_ACCOUNTS':
        r['Response value'] = 'false'
    elif q.startswith('PSL_DATA_TYPES_'):
        if a in selected_types:
            r['Response value'] = 'true'
    elif q.startswith('PSL_DATA_USAGE_RESPONSES:'):
        parts = q.split(':')
        typ, kind = parts[1], parts[2]
        if typ not in selected_types:
            continue
        if kind == 'PSL_DATA_USAGE_COLLECTION_AND_SHARING' and a in ('PSL_DATA_USAGE_ONLY_COLLECTED', 'PSL_DATA_USAGE_ONLY_SHARED'):
            r['Response value'] = 'true'
        elif kind == 'PSL_DATA_USAGE_EPHEMERAL':
            r['Response value'] = 'false'
        elif kind == 'DATA_USAGE_USER_CONTROL' and a == 'PSL_DATA_USAGE_USER_CONTROL_REQUIRED':
            r['Response value'] = 'true'
        elif kind in ('DATA_USAGE_COLLECTION_PURPOSE', 'DATA_USAGE_SHARING_PURPOSE') and a in usage_purposes:
            r['Response value'] = 'true'

with open(dst, 'w', encoding='utf-8', newline='') as f:
    w = csv.DictWriter(f, fieldnames=fields)
    w.writeheader()
    w.writerows(rows)
print('skrev', dst, 'med', sum(1 for r in rows if r['Response value']), 'satte svar')
for r in rows:
    if r['Response value']:
        print(r['Question ID (machine readable)'], '|', r['Response ID (machine readable)'], '|', r['Response value'])
