## 1. Architecture Design
Frontend -> Supabase (Auth + Database + Storage)

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite@6
- Backend: Supabase
- Database: Supabase PostgreSQL

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Dashboard页面 |
| /records | 护理记录页面 |
| /cats | 猫咪档案页面 |
| /history | 历史记录页面 |
| /login | 登录页面 |

## 4. Data Model

### 4.1 Tables
**cats** (猫咪信息表):
- id UUID PRIMARY KEY
- name TEXT NOT NULL
- color TEXT
- breed TEXT
- created_at TIMESTAMP

**records** (护理记录表):
- id UUID PRIMARY KEY
- user_id UUID REFERENCES auth.users(id)
- cat_id UUID REFERENCES cats(id)
- type TEXT NOT NULL (feeding/litter/water/medicine)
- notes TEXT
- created_at TIMESTAMP

### 4.2 Initial Data
INSERT INTO cats (name, color, breed) VALUES 
('歪歪', '橘色', '田园猫'),
('扭扭', '黑白', '奶牛猫'),
('泡面', '三花', '田园猫');
