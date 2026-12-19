import zipfile, io, os, re
p = os.path.expandvars(r'%LOCALAPPDATA%\Temp\opencode\ads\api.aar')
z = zipfile.ZipFile(p)
c = zipfile.ZipFile(io.BytesIO(z.read('classes.jar')))
for name in ['com/google/android/gms/ads/RequestConfiguration$MaxAdContentRating.class',
             'com/google/android/gms/ads/RequestConfiguration.class']:
    d = c.read(name)
    print(name)
    print([x.decode() for x in re.findall(rb'[A-Za-z_$][A-Za-z0-9_$]{1,40}', d)])
    print()
