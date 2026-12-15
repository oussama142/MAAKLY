const 【entity-express¦canonical_name=express】 = require('【entity-express¦canonical_name=express】');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
const cors = require('cors');
const app = 【entity-express¦canonical_name=express】();
app.use(cors());
app.use(【entity-express¦canonical_name=express】.json());

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const SECRET = 'maakly-2026';

app.post('/api/register', async (req,res)=>{
  const {name,email,password} = req.body;
  if(!name || !email || !password) return res.json({ok:false, msg:'عمر كاع الخانات'});
  const hash = await bcrypt.hash(password, 10);
  try{
    const r = await pool.query('INSERT INTO users(name,email,password_hash) VALUES($1,$2,$3) RETURNING id,name,email',[name,email,hash]);
    res.json({ok:true, user:r.rows[0]});
  }catch(e){ res.json({ok:false, msg:'هاد الإيميل مسجل من قبل'}); }
});

app.post('/api/login', async (req,res)=>{
  const {email,password} = req.body;
  const r = await pool.query('SELECT * FROM users WHERE email=$1',[email]);
  if(r.rows.length===0) return res.json({ok:false, msg:'هاد الحساب مكاينش'});
  const user = r.rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);
  if(!ok) return res.json({ok:false, msg:'كلمة السر غالطة'});
  const token = jwt.sign({id:user.id}, SECRET);
  res.json({ok:true, token, user:{id:user.id, name:user.name, email:user.email}});
});

app.listen(process.env.PORT || 3000, ()=>console.log('MAAKLY running'));
