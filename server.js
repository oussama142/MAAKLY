const 【entity-express¦canonical_name=express】 = require('【entity-express¦canonical_name=express】');
const cors = require('cors');
const path = require('path');
const app = 【entity-express¦canonical_name=express】();
app.use(cors());
app.use(【entity-express¦canonical_name=express】.json());
app.use(【entity-express¦canonical_name=express】.static(__dirname));
let posts = [
  { id: 1, name: 'سلمى العلوي', text: 'نهار جديد وطاقة جديدة 🔥 شكون غادي يبدا معايا التحدي اليوم؟', likes: 125, time: '1 س' },
  { id: 2, name: 'Bot Salma 12 🤖', text: '💪 النجاح كيبدا بخطوة صغيرة اليوم. ما تستسلمش!', likes: 89, time: '2 س' },
  { id: 3, name: 'يوسف بنعمر', text: '📰 عاجل: المنتخب المغربي يستعد لمباراة قوية، توقعاتكم؟', likes: 342, time: '3 س' }
];
const botTexts = [
  '💪 تحفيز: ما تستسلمش، كمل!',
  '📰 عاجل: أخبار جديدة اليوم من المغرب',
  '🏆 تحدي اليوم: دير 20 دقيقة رياضة!',
  '🌟 أنت أقوى مما كتظن',
  '📰 جديد: تكنولوجيا جديدة كتغير العالم'
];
let botCount = 0;
app.get('/', (req, res) => { res.sendFile(path.join(__dirname, 'index.html')); });
app.get('/api/posts', (req, res) => { res.json(posts); });
app.post('/api/posts', (req, res) => {
  const p = { id: Date.now(), name: req.body.name || 'SHADOW ANGEL', text: req.body.text, likes: 0, time: 'الآن' };
  posts.unshift(p);
  res.json(p);
});
app.post('/api/like/:id', (req, res) => {
  const p = posts.find(x => x.id == req.params.id);
  if (p) p.likes++;
  res.json(p || {});
});
app.get('/api/bots/run', (req, res) => {
  for (let i = 0; i < 5; i++) {
    botCount++;
    posts.unshift({ id: Date.now() + i, name: 'Bot ' + botCount + ' 🤖', text: botTexts[botCount % botTexts.length], likes: 0, time: 'الآن' });
  }
  res.json({ ok: true, total: botCount, posts: posts.slice(0, 5) });
});
app.get('/api/health', (req, res) => { res.json({ ok: true, app: 'MAAKLY', posts: posts.length }); });
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('MAAKLY running on ' + PORT));
