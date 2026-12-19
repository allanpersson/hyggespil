import zipfile, io, os, re
p = os.path.expandvars(r'%LOCALAPPDATA%\Temp\opencode\ump\user-messaging-platform-4.0.0.aar')
z = zipfile.ZipFile(p); c = zipfile.ZipFile(io.BytesIO(z.read('classes.jar')))
for name in ['com/google/android/ump/ConsentInformation.class', 'com/google/android/ump/ConsentInformation$PrivacyOptionsRequirementStatus.class', 'com/google/android/ump/UserMessagingPlatform.class']:
    try:
        d = c.read(name)
        toks = sorted(set(x.decode() for x in re.findall(rb'[A-Za-z_$][A-Za-z0-9_$]{2,60}', d)))
        print(name)
        print([t for t in toks if any(k in t.lower() for k in ['privacy','option','canrequest','required','unknown','show','load','consent'])][:80])
    except KeyError:
        print('missing', name)
