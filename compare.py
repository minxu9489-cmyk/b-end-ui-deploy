from PIL import Image,ImageChops
a,b=[Image.open(f+'.png').convert('RGB') for f in ('reference','baseline')]
assert a.size==b.size==(1125,2436)
c=Image.new('RGB',(3375,2436))
for i,p in enumerate([a,b,ImageChops.difference(a,b)]):c.paste(p,(1125*i,0))
c.save('comparison.png')
c.resize((1125,812),1).save('.tools/check.png')

