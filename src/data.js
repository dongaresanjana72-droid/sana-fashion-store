export const img = (id, w = 700, zoom) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${Math.round(w*1.3)}&q=80${zoom ? `&crop=focalpoint&fp-y=${zoom[0]}&fp-z=${zoom[1]}` : ''}`
export const CATS = [
 ['women',"Women's Fashion",'1483985988355-763728e1935b'],['men',"Men's Fashion",'1617127365659-c47fa864d8bc'],
 ['dresses','Dresses','1595777457583-95e059d581b8'],['tops','Tops & Shirts','1596755094514-f87e34085b2c'],
 ['jeans','Jeans & Trousers','1542272604-787c3835535d'],['shoes','Shoes','1543163521-1bf539c55dd2'],
 ['bags','Bags & Accessories','1548036328-c9fa89d128fa']]
export const SIZES = ['XS','S','M','L','XL','XXL']
export const COLORS = { Black:'#111', White:'#fff', Beige:'#d8c3a5', Blue:'#47648a', Red:'#8e2f2f', Green:'#5c6b50', Brown:'#7a5438' }
// name, gender, type, price, mrp, brand, photo, colors, rating, reviews, stock
const rows = [
['Satin Slip Midi Dress','Women','dresses',2799,3999,'Sana Atelier','1595777457583-95e059d581b8','Red,Black',4.8,412,9],
['Floral Summer Dress','Women','dresses',1899,2999,'Meher','1572804013309-59a88b7e92f1','Red,Beige',4.5,286,20],
['Flowing Wrap Dress','Women','dresses',3299,4499,'Sana Atelier','1496747611176-843222e1e57c','Blue,White',4.7,198,4],
['Evening Column Dress','Women','dresses',4599,5999,'Noor','1539008835657-9e8e9680c956','Black',4.6,121,7],
['Essential Cotton Tee','Women','tops',799,1199,'Basics Co.','1521572163474-6864f9cf17ab','White,Black,Beige',4.3,934,50],
['Tailored Poplin Shirt','Men','tops',1699,2499,'Arvo','1596755094514-f87e34085b2c','Blue,White',4.4,305,18],
['Oxford Weekend Shirt','Men','tops',1499,2199,'Arvo','1602810318383-e386cc2a3ccf','Blue,Green',4.2,177,0],
['Classic Straight Jeans','Women','jeans',2199,3299,'Denim Lab','1542272604-787c3835535d','Blue,Black',4.6,640,25],
['Slim Indigo Jeans','Men','jeans',2399,3499,'Denim Lab','1541099649105-f69ad21f3246','Blue',4.4,388,14],
['Relaxed Chino Trousers','Men','jeans',1999,2799,'Basics Co.','1473966968600-fa801b869a1a','Beige,Brown,Green',4.1,209,30],
['Court Stiletto Heels','Women','shoes',3499,4999,'Noor','1543163521-1bf539c55dd2','Red,Black',4.5,156,8],
['Street Runner Sneakers','Men','shoes',4299,5999,'Stride','1549298916-b41d501d3772','Red,White',4.7,812,16],
['Retro Court Sneakers','Women','shoes',3799,4999,'Stride','1560769629-975ec94e6a86','White,Green',4.6,367,11],
['Leather Satchel','Women','bags',3999,5499,'Meher','1548036328-c9fa89d128fa','Brown,Black',4.8,265,6],
['Structured Handbag','Women','bags',4499,6499,'Noor','1584917865442-de89df76afd3','Beige,Black',4.7,143,10],
['City Backpack','Men','bags',2299,3199,'Stride','1553062407-98eeb64c6a62','Black,Brown',4.3,221,22],
['Minimal Dial Watch','Men','bags',5499,7999,'Arvo','1524592094714-0f0654e20314','Brown,Black',4.9,97,5],
['Sharp Two-Piece Suit','Men','men',8999,12999,'Arvo','1507679799987-c73779587ccf','Black,Blue',4.8,89,5],
['Statement Street Look','Women','women',3199,4299,'Meher','1515886657613-9f3515b0c78f','Green,Beige',4.4,174,12],
['Soft Layering Set','Women','women',2599,3799,'Sana Atelier','1434389677669-e08b4cac3105','Beige,White',4.2,132,19]]
export const PRODUCTS = rows.map((r,i) => { const [name,gender,type,price,mrp,brand,photo,colors,rating,reviews,stock]=r
 return { id:i+1,name,gender,type,price,mrp,brand,photo,rating,reviews,stock,colors:colors.split(','),
 sizes: type==='bags' ? ['One size'] : SIZES.slice(i%2, i%2+5), off: Math.round((1-price/mrp)*100), added:(i*7)%20 } })
export const inCat = (p,c) => !c || p.type===c || p.gender.toLowerCase()===c
export const inr = n => '₹' + Math.round(n).toLocaleString('en-IN')
