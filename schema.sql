CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  password_hash TEXT,
  avatar VARCHAR(255),
  bio TEXT,
  followers INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  user_id INT,
  text TEXT NOT NULL,
  image_url VARCHAR(255),
  likes INT DEFAULT 0,
  is_bot BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS comments (
  id SERIAL PRIMARY KEY,
  post_id INT,
  user_id INT,
  text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS likes (
  id SERIAL PRIMARY KEY,
  post_id INT,
  user_id INT,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS pages (
  id SERIAL PRIMARY KEY,
  owner_id INT,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(100),
  followers INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS bots (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  active BOOLEAN DEFAULT TRUE,
  posts_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
INSERT INTO users (name, email, bio) VALUES ('SHADOW ANGEL', 'shadow@maakly.com', 'صانع محتوى رقمي - كازا، المغرب') ON CONFLICT DO NOTHING;
INSERT INTO posts (user_id, text, likes, is_bot) VALUES (1, 'مرحبا بيكم في MAAKLY - ديما معاك 🔥', 125, FALSE) ON CONFLICT DO NOTHING;
INSERT INTO bots (name, active) VALUES ('Bot Salma', TRUE), ('Bot Youssef', TRUE), ('Bot Aya', TRUE) ON CONFLICT DO NOTHING;
