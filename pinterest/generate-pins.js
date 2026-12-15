const { chromium } = require('playwright');
const pins = [
 {f:'01-japanese-beauty', eye:'Japanese Beauty', t:'5 J-Beauty Drugstore Finds Worth the Hype', items:['Hyaluronic Lotion','Watery UV Sunscreen','Oil Blotting Paper','Steam Eye Mask','Precision Eyelash Curler'], bg:'#f6efe9', acc:'#b5838d'},
 {f:'02-japanese-kitchen', eye:'Japanese Kitchen', t:'Kitchen Tools Japanese Cooks Swear By', items:['Mandoline Slicer','Santoku Knife','Whetstone','Donabe Clay Pot','Bamboo Sushi Mat'], bg:'#f1efe9', acc:'#6f7959'},
 {f:'03-japandi-living', eye:'Japandi Living', t:'Calm Japanese-Style Living Room Ideas', items:['Linen Noren Curtain','Natural Incense','Hasami Porcelain Mugs','Floor Cushion (Zabuton)','Paper Lantern Lamp'], bg:'#eef2f6', acc:'#7c8a97'},
 {f:'04-ikebana-beginner', eye:'Ikebana 101', t:'Everything You Need to Start Ikebana', items:['Kenzan Flower Frog','Ikebana Scissors','Shallow Suiban Vase','Beginner Ikebana Book','Small Water Sprayer'], bg:'#f4f1ea', acc:'#a26769'},
 {f:'05-japanese-garden-tools', eye:'Japanese Garden Tools', t:'Garden Tools Made to Last a Lifetime', items:['Hori Hori Garden Knife','Bypass Pruning Shears','Nejiri Gama Weeder','Bonsai Shears','Pruning Saw'], bg:'#eef0e6', acc:'#5d6b4a'},
 {f:'06-japan-emergency-kit', eye:'Bosai: Japan-Style Prep', t:'Emergency Kit Checklist Inspired by Japan', items:['Long-Life Water & Rice','Hand-Crank Radio','LED Headlamp','Portable Toilet Bags','Furoshiki Wrap Cloth'], bg:'#f3eee6', acc:'#b0603d'},
 {f:'07-japanese-small-gifts', eye:'Small Japanese Gifts', t:'Stocking Stuffers from Japan', items:['Tenugui Hand Towel','Washi Masking Tape','Gel Ink Pens','Chopsticks Set','Furoshiki Cloth'], bg:'#f6f0ea', acc:'#9a4f50'},
 {f:'08-japanese-gift-guide', eye:'Gift Guide 2026', t:'Thoughtful Japanese Gifts She Will Love', items:['Steam Eye Masks','Ceramic Tea Set','Natural Incense','Oil Blotting Paper','Hand Towel Set'], bg:'#f1efe9', acc:'#838d6b'},
];
const html = p => `<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,500&family=Poppins:wght@400;500&display=swap" rel="stylesheet"><style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1000px;height:1500px;background:${p.bg};font-family:Poppins;color:#262524;position:relative;overflow:hidden}
.c{position:absolute;inset:48px;border:2px solid ${p.acc}55;padding:90px 80px;display:flex;flex-direction:column}
.sun{position:absolute;right:-120px;top:-120px;width:420px;height:420px;border-radius:50%;background:${p.acc};opacity:.18}
.eye{font-family:'Playfair Display';font-style:italic;font-size:44px;color:${p.acc}}
h1{font-family:'Playfair Display';font-weight:600;font-size:84px;line-height:1.08;margin:18px 0 40px}
.d{width:70px;height:4px;background:${p.acc};margin-bottom:50px}
ol{list-style:none;counter-reset:n}li{counter-increment:n;display:flex;align-items:center;gap:30px;font-size:42px;padding:22px 0;border-bottom:1px solid #26252418}
li:before{content:counter(n);flex:0 0 70px;height:70px;border-radius:50%;background:${p.acc};color:#fff;font-size:34px;display:flex;align-items:center;justify-content:center}
.f{margin-top:auto;font-size:30px;letter-spacing:.12em;text-transform:uppercase;color:#55524d}
</style></head><body><div class="sun"></div><div class="c"><div class="eye">${p.eye}</div><h1>${p.t}</h1><div class="d"></div><ol>${p.items.map(i=>`<li>${i}</li>`).join('')}</ol><div class="f">Shop the list &rarr; tap the pin</div></div></body></html>`;
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1000,height:1500}});
for(const p of pins){await pg.setContent(html(p),{waitUntil:'networkidle'});await pg.evaluate(()=>document.fonts.ready);
await pg.screenshot({path:`/home/user/Mylp57/pinterest/pins/${p.f}.png`});}
await b.close();})();
