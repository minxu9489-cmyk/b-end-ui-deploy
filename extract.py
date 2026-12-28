from PIL import Image,ImageDraw,ImageFilter
import numpy as np
im=Image.open('reference.png').convert('RGB')
def save(name,box,mask):
    pic=im.crop(box)
    pic.putalpha(mask)
    pic.save('src/assets/images/'+name+'.png')
m=Image.new('L',(600,600))
ImageDraw.Draw(m).ellipse((0,0,599,599),255)
save('avatar',(60,291,210,441),m.resize((150,150),1))
for x,name in zip([198,441,684,929],['asset-management','rights-protection','income-assessment','smart-assistant']):
    box=(x-60,827,x+60,949)
    m=Image.new('L',(480,488))
    ImageDraw.Draw(m).ellipse((1,0,477,485),255)
    save(name,box,m.resize((120,122),1))
m=Image.new('L',im.size)
ImageDraw.Draw(m).polygon([(798,569),(802,550),(809,541),(818,538),(902,546),(915,552),(920,561),(917,585),(931,593),(948,584),(961,583),(970,589),(973,600),(968,616),(951,633),(953,640),(940,704),(924,705),(914,726),(895,741),(875,743),(776,722),(759,713),(753,698),(754,682),(735,673),(722,657),(722,646),(730,636),(742,635),(761,645),(774,590),(782,577)],255)
b=(715,533,981,749)
save('wallet-ip',b,m.crop(b).filter(ImageFilter.GaussianBlur(1.1)))
