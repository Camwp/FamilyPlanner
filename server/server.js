import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import sqlite3 from 'sqlite3';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { createServer } from 'http';
import { Server } from 'socket.io';
import https from 'https';
import http from 'http';
import fs from 'fs';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "https://casualhorizons.com:3008",
    methods: ["GET", "POST"]
  }
});

const JWT_SECRET = 'cozi-family-secret-key';
const PORT = 3008;

// Middleware
app.use(cors({
  origin: 'https://casualhorizons.com:3008',
  credentials: true
}));
app.use(express.json());
app.use('/uploads', express.static(join(__dirname, 'uploads')));
const distPath = join(__dirname, "..", "dist");
app.use(express.static(distPath));

// File upload configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, join(__dirname, 'uploads'))
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
  }
});
const upload = multer({ storage: storage });

// Database setup
const db = new sqlite3.Database('family_planner.db');

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      firstName TEXT NOT NULL,
      lastName TEXT NOT NULL,
      role TEXT DEFAULT 'member',
      color TEXT DEFAULT '#3B82F6',
      familyCode TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Calendar events table
  db.run(`
    CREATE TABLE IF NOT EXISTS calendar_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      startDate TEXT NOT NULL,
      endDate TEXT,
      startTime TEXT,
      endTime TEXT,
      userId INTEGER,
      familyCode TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users (id)
    )
  `);

  // Shopping lists table
  db.run(`
    CREATE TABLE IF NOT EXISTS shopping_lists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      familyCode TEXT NOT NULL,
      createdBy INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (createdBy) REFERENCES users (id)
    )
  `);

  // Shopping items table
  db.run(`
    CREATE TABLE IF NOT EXISTS shopping_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      listId INTEGER,
      item TEXT NOT NULL,
      completed INTEGER DEFAULT 0,
      addedBy INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (listId) REFERENCES shopping_lists(id) ON DELETE CASCADE,
      FOREIGN KEY (addedBy) REFERENCES users (id)
    )
  `);

  // Todo lists table
  db.run(`
    CREATE TABLE IF NOT EXISTS todo_lists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      familyCode TEXT NOT NULL,
      createdBy INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (createdBy) REFERENCES users (id)
    )
  `);

  // Todo items table
  db.run(`
    CREATE TABLE IF NOT EXISTS todo_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      listId INTEGER,
      task TEXT NOT NULL,
      priority TEXT DEFAULT 'medium',
      assignedTo INTEGER,
      completed INTEGER DEFAULT 0,
      dueDate TEXT,
      createdBy INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (listId) REFERENCES todo_lists (id),
      FOREIGN KEY (assignedTo) REFERENCES users (id),
      FOREIGN KEY (createdBy) REFERENCES users (id)
    )
  `);

  // Journal entries table
  db.run(`
    CREATE TABLE IF NOT EXISTS journal_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      photo TEXT,
      userId INTEGER,
      familyCode TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users (id)
    )
  `);

  // Recipes table
  db.run(`
    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      ingredients TEXT NOT NULL,
      instructions TEXT NOT NULL,
      prepTime INTEGER,
      cookTime INTEGER,
      servings INTEGER,
      photo TEXT,
      userId INTEGER,
      familyCode TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users (id)
    )
  `);

  // Meal plans table
  db.run(`
    CREATE TABLE IF NOT EXISTS meal_plans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      mealType TEXT NOT NULL,
      recipeId INTEGER,
      recipeName TEXT,
      familyCode TEXT NOT NULL,
      createdBy INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (recipeId) REFERENCES recipes (id),
      FOREIGN KEY (createdBy) REFERENCES users (id)
    )
  `);

  // Contacts table
  db.run(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      address TEXT,
      category TEXT DEFAULT 'general',
      familyCode TEXT NOT NULL,
      createdBy INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (createdBy) REFERENCES users (id)
    )
  `);

  // Photos table
  db.run(`
    CREATE TABLE IF NOT EXISTS photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      originalName TEXT NOT NULL,
      description TEXT,
      userId INTEGER,
      familyCode TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users (id)
    )
  `);
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Auth routes
app.post('/api/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, familyCode } = req.body;

    if (!email || !password || !firstName || !lastName || !familyCode) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      'INSERT INTO users (email, password, firstName, lastName, familyCode) VALUES (?, ?, ?, ?, ?)',
      [email, hashedPassword, firstName, lastName, familyCode],
      function (err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'Email already exists' });
          }
          return res.status(500).json({ error: 'Registration failed' });
        }

        const token = jwt.sign(
          { userId: this.lastID, email, firstName, lastName, familyCode },
          JWT_SECRET
        );

        res.json({
          token,
          user: {
            id: this.lastID,
            email,
            firstName,
            lastName,
            familyCode
          }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
      if (err || !user) {
        return res.status(400).json({ error: 'Invalid credentials' });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(400).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign(
        {
          userId: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          familyCode: user.familyCode
        },
        JWT_SECRET
      );

      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          familyCode: user.familyCode
        }
      });
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Calendar routes
app.get('/api/calendar/events', authenticateToken, (req, res) => {
  const { familyCode } = req.user;

  db.all(
    `SELECT ce.*, u.firstName, u.lastName, u.color 
     FROM calendar_events ce 
     JOIN users u ON ce.userId = u.id 
     WHERE ce.familyCode = ? 
     ORDER BY ce.startDate, ce.startTime`,
    [familyCode],
    (err, events) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(events);
    }
  );
});

app.post('/api/calendar/events', authenticateToken, (req, res) => {
  const { title, description, startDate, endDate, startTime, endTime } = req.body;
  const { userId, familyCode } = req.user;

  db.run(
    'INSERT INTO calendar_events (title, description, startDate, endDate, startTime, endTime, userId, familyCode) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [title, description, startDate, endDate, startTime, endTime, userId, familyCode],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      const newEvent = {
        id: this.lastID,
        title,
        description,
        startDate,
        endDate,
        startTime,
        endTime,
        userId,
        familyCode
      };

      io.emit('calendarUpdate', newEvent);
      res.json(newEvent);
    }
  );
});

// Shopping lists routes
app.get('/api/shopping-lists', authenticateToken, (req, res) => {
  const { familyCode } = req.user;

  db.all(
    `SELECT sl.*, u.firstName, u.lastName,
     COUNT(si.id) as totalItems,
     COUNT(CASE WHEN si.completed = 1 THEN 1 END) as completedItems
     FROM shopping_lists sl 
     LEFT JOIN users u ON sl.createdBy = u.id 
     LEFT JOIN shopping_items si ON sl.id = si.listId
     WHERE sl.familyCode = ?
     GROUP BY sl.id
     ORDER BY sl.createdAt DESC`,
    [familyCode],
    (err, lists) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(lists);
    }
  );
});

app.post('/api/shopping-lists', authenticateToken, (req, res) => {
  const { name } = req.body;
  const { userId, familyCode } = req.user;

  db.run(
    'INSERT INTO shopping_lists (name, familyCode, createdBy) VALUES (?, ?, ?)',
    [name, familyCode, userId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      const newList = {
        id: this.lastID,
        name,
        familyCode,
        createdBy: userId
      };

      io.emit('shoppingListUpdate', newList);
      res.json(newList);
    }
  );
});

app.get('/api/shopping-lists/:id/items', authenticateToken, (req, res) => {
  const listId = req.params.id;

  db.all(
    `SELECT si.*, u.firstName, u.lastName 
     FROM shopping_items si 
     LEFT JOIN users u ON si.addedBy = u.id 
     WHERE si.listId = ? 
     ORDER BY si.completed, si.createdAt`,
    [listId],
    (err, items) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(items);
    }
  );
});

app.post('/api/shopping-lists/:id/items', authenticateToken, (req, res) => {
  const { item } = req.body;
  const listId = req.params.id;
  const { userId } = req.user;

  db.run(
    'INSERT INTO shopping_items (listId, item, addedBy) VALUES (?, ?, ?)',
    [listId, item, userId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      const newItem = {
        id: this.lastID,
        listId,
        item,
        completed: 0,
        addedBy: userId
      };

      io.emit('shoppingItemUpdate', newItem);
      res.json(newItem);
    }
  );
});

app.put('/api/shopping-items/:id', authenticateToken, (req, res) => {
  const { completed } = req.body;
  const itemId = req.params.id;

  db.run(
    'UPDATE shopping_items SET completed = ? WHERE id = ?',
    [completed, itemId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      io.emit('shoppingItemToggle', { id: itemId, completed });
      res.json({ id: itemId, completed });
    }
  );
});
app.delete('/api/shopping-lists/:id', authenticateToken, (req, res) => {
  const listId = req.params.id;
  const { familyCode, userId } = req.user;

  db.get(
    'SELECT id, familyCode, createdBy FROM shopping_lists WHERE id = ?',
    [listId],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!row || row.familyCode !== familyCode) {
        return res.status(404).json({ error: 'List not found' });
      }
      // Optional ownership check:
      // if (row.createdBy !== userId) return res.status(403).json({ error: 'Not allowed' });

      db.serialize(() => {
        // If you don't have ON DELETE CASCADE set:
        db.run('DELETE FROM shopping_items WHERE listId = ?', [listId], (err2) => {
          if (err2) return res.status(500).json({ error: err2.message });

          db.run('DELETE FROM shopping_lists WHERE id = ?', [listId], function (err3) {
            if (err3) return res.status(500).json({ error: err3.message });
            io.emit('shoppingListDeleted', { id: listId });
            res.json({ success: true, id: Number(listId) });
          });
        });
      });
    }
  );
});

// Todo lists routes (similar structure to shopping lists)
app.get('/api/todo-lists', authenticateToken, (req, res) => {
  const { familyCode } = req.user;

  db.all(
    `SELECT tl.*, u.firstName, u.lastName,
     COUNT(ti.id) as totalTasks,
     COUNT(CASE WHEN ti.completed = 1 THEN 1 END) as completedTasks
     FROM todo_lists tl 
     LEFT JOIN users u ON tl.createdBy = u.id 
     LEFT JOIN todo_items ti ON tl.id = ti.listId
     WHERE tl.familyCode = ?
     GROUP BY tl.id
     ORDER BY tl.createdAt DESC`,
    [familyCode],
    (err, lists) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(lists);
    }
  );
});

app.post('/api/todo-lists', authenticateToken, (req, res) => {
  const { name } = req.body;
  const { userId, familyCode } = req.user;

  db.run(
    'INSERT INTO todo_lists (name, familyCode, createdBy) VALUES (?, ?, ?)',
    [name, familyCode, userId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      const newList = {
        id: this.lastID,
        name,
        familyCode,
        createdBy: userId
      };

      io.emit('todoListUpdate', newList);
      res.json(newList);
    }
  );
});

app.get('/api/todo-lists/:id/items', authenticateToken, (req, res) => {
  const listId = req.params.id;

  db.all(
    `SELECT ti.*, u1.firstName as createdByFirstName, u1.lastName as createdByLastName,
     u2.firstName as assignedToFirstName, u2.lastName as assignedToLastName
     FROM todo_items ti 
     LEFT JOIN users u1 ON ti.createdBy = u1.id 
     LEFT JOIN users u2 ON ti.assignedTo = u2.id
     WHERE ti.listId = ? 
     ORDER BY ti.priority DESC, ti.completed, ti.createdAt`,
    [listId],
    (err, items) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(items);
    }
  );
});

app.post('/api/todo-lists/:id/items', authenticateToken, (req, res) => {
  const { task, priority, assignedTo, dueDate } = req.body;
  const listId = req.params.id;
  const { userId } = req.user;

  db.run(
    'INSERT INTO todo_items (listId, task, priority, assignedTo, dueDate, createdBy) VALUES (?, ?, ?, ?, ?, ?)',
    [listId, task, priority, assignedTo, dueDate, userId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      const newItem = {
        id: this.lastID,
        listId,
        task,
        priority,
        assignedTo,
        dueDate,
        completed: 0,
        createdBy: userId
      };

      io.emit('todoItemUpdate', newItem);
      res.json(newItem);
    }
  );
});

// Journal routes
app.get('/api/journal', authenticateToken, (req, res) => {
  const { familyCode } = req.user;

  db.all(
    `SELECT je.*, u.firstName, u.lastName 
     FROM journal_entries je 
     JOIN users u ON je.userId = u.id 
     WHERE je.familyCode = ? 
     ORDER BY je.createdAt DESC`,
    [familyCode],
    (err, entries) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(entries);
    }
  );
});

app.post('/api/journal', authenticateToken, upload.single('photo'), (req, res) => {
  const { title, content } = req.body;
  const { userId, familyCode } = req.user;
  const photo = req.file ? req.file.filename : null;

  db.run(
    'INSERT INTO journal_entries (title, content, photo, userId, familyCode) VALUES (?, ?, ?, ?, ?)',
    [title, content, photo, userId, familyCode],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      const newEntry = {
        id: this.lastID,
        title,
        content,
        photo,
        userId,
        familyCode
      };

      io.emit('journalUpdate', newEntry);
      res.json(newEntry);
    }
  );
});

// Get family members
app.get('/api/family-members', authenticateToken, (req, res) => {
  const { familyCode } = req.user;

  db.all(
    'SELECT id, firstName, lastName, email, color FROM users WHERE familyCode = ?',
    [familyCode],
    (err, members) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(members);
    }
  );
});

// Socket.io connection
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(join(distPath, "index.html"));
});

const dev = (process.env.DEVMODE || false)
if (dev == 'false') {
  // 👨‍💻 Local HTTP dev server
  http.createServer(app).listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Dev server running at http://localhost:${PORT}`);
  });
} else {
  // 🔐 Production HTTPS server using Let's Encrypt certs
  const httpsOptions = {
    key: fs.readFileSync('/etc/letsencrypt/live/casualhorizons.com/privkey.pem'),
    cert: fs.readFileSync('/etc/letsencrypt/live/casualhorizons.com/fullchain.pem')
  };

  https.createServer(httpsOptions, app).listen(PORT, '0.0.0.0', () => {
    console.log(`🌐 HTTPS Backend Server running at https://assets.casualhorizons.com:${PORT}`);
  });
}
