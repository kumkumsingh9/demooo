const img=document.getElementById('img');
const btn=document.getElementById('btn');

const pics=[
    'https://banner2.cleanpng.com/20180611/bfr/aa8o2tu4w.webp',
   ' https://banner2.cleanpng.com/20230722/szy/transparent-superhero-1711102041131.webp',
   'https://banner2.cleanpng.com/20180927/zbc/kisspng-deviantart-artist-work-of-art-game-power-rangers-super-sentai-original-fanart-favouri-5bac6030cf8126.8636658815380234728499.jpg'
]
btn.addEventListener('click',function(){
    const n=Math.floor(Math.random()*pics.length);
    img.src=pics[n];

})