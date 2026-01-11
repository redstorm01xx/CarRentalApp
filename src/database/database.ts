import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('carrental.db');

export const initDatabase = async (): Promise<void> => {
  try {
    // Créer la table Users
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT CHECK(role IN ('admin', 'user')) DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Créer la table Cars
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS cars (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        brand TEXT NOT NULL,
        model TEXT NOT NULL,
        price REAL NOT NULL,
        year INTEGER NOT NULL,
        available BOOLEAN DEFAULT 1,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Créer la table Rentals
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS rentals (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        car_id INTEGER NOT NULL,
        start_date DATE NOT NULL,
        end_date DATE NOT NULL,
        total_price REAL NOT NULL,
        status TEXT CHECK(status IN ('active', 'completed', 'cancelled')) DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id),
        FOREIGN KEY (car_id) REFERENCES cars (id)
      );
    `);

    // Insérer des données initiales
    await seedInitialData();
    
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
  }
};

const seedInitialData = async (): Promise<void> => {
  try {
    // Vérifier si des données existent déjà
    const usersCount = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM users');
    
    if (usersCount.count === 0) {
      // Insérer admin
      await db.runAsync(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        ['Admin', 'admin@location.com', 'admin123', 'admin']
      );

      // Insérer utilisateur test
      await db.runAsync(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        ['Jean Dupont', 'jean.dupont@email.com', 'user123']
      );

      // Insérer des voitures
      await db.runAsync(
        'INSERT INTO cars (brand, model, price, year, available, image_url) VALUES (?, ?, ?, ?, ?, ?)',
        ['Toyota', 'Corolla', 50, 2022, 1, 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400']
      );

      await db.runAsync(
        'INSERT INTO cars (brand, model, price, year, available, image_url) VALUES (?, ?, ?, ?, ?, ?)',
        ['Honda', 'Civic', 60, 2023, 0, 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400']
      );

      console.log('Initial data seeded successfully');
    }
  } catch (error) {
    console.error('Error seeding initial data:', error);
  }
};

// Opérations CRUD pour Users
export const userRepository = {
  async getAll(): Promise<any[]> {
    return await db.getAllAsync('SELECT * FROM users ORDER BY created_at DESC');
  },

  async getById(id: number): Promise<any | null> {
    return await db.getFirstAsync('SELECT * FROM users WHERE id = ?', [id]);
  },

  async getByEmail(email: string): Promise<any | null> {
    return await db.getFirstAsync('SELECT * FROM users WHERE email = ?', [email]);
  },

  async create(user: { name: string; email: string; password: string; role?: string }): Promise<number> {
    const result = await db.runAsync(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [user.name, user.email, user.password, user.role || 'user']
    );
    return result.lastInsertRowId;
  },

  async update(id: number, user: Partial<{ name: string; email: string; password: string }>): Promise<void> {
    const updates = [];
    const values = [];

    if (user.name) {
      updates.push('name = ?');
      values.push(user.name);
    }
    if (user.email) {
      updates.push('email = ?');
      values.push(user.email);
    }
    if (user.password) {
      updates.push('password = ?');
      values.push(user.password);
    }

    if (updates.length > 0) {
      values.push(id);
      await db.runAsync(
        `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
        values
      );
    }
  },

  async delete(id: number): Promise<void> {
    await db.runAsync('DELETE FROM users WHERE id = ?', [id]);
  }
};

// Opérations CRUD pour Cars
export const carRepository = {
  async getAll(): Promise<any[]> {
    return await db.getAllAsync('SELECT * FROM cars ORDER BY created_at DESC');
  },

  async getAvailable(): Promise<any[]> {
    return await db.getAllAsync('SELECT * FROM cars WHERE available = 1 ORDER BY created_at DESC');
  },

  async getById(id: number): Promise<any | null> {
    return await db.getFirstAsync('SELECT * FROM cars WHERE id = ?', [id]);
  },

  async create(car: { brand: string; model: string; price: number; year: number; image_url: string; available?: boolean }): Promise<number> {
    const result = await db.runAsync(
      'INSERT INTO cars (brand, model, price, year, image_url, available) VALUES (?, ?, ?, ?, ?, ?)',
      [car.brand, car.model, car.price, car.year, car.image_url, car.available ?? true]
    );
    return result.lastInsertRowId;
  },

  async update(id: number, car: Partial<{ brand: string; model: string; price: number; year: number; image_url: string; available: boolean }>): Promise<void> {
    const updates = [];
    const values = [];

    if (car.brand) {
      updates.push('brand = ?');
      values.push(car.brand);
    }
    if (car.model) {
      updates.push('model = ?');
      values.push(car.model);
    }
    if (car.price) {
      updates.push('price = ?');
      values.push(car.price);
    }
    if (car.year) {
      updates.push('year = ?');
      values.push(car.year);
    }
    if (car.image_url) {
      updates.push('image_url = ?');
      values.push(car.image_url);
    }
    if (car.available !== undefined) {
      updates.push('available = ?');
      values.push(car.available ? 1 : 0);
    }

    if (updates.length > 0) {
      values.push(id);
      await db.runAsync(
        `UPDATE cars SET ${updates.join(', ')} WHERE id = ?`,
        values
      );
    }
  },

  async delete(id: number): Promise<void> {
    await db.runAsync('DELETE FROM cars WHERE id = ?', [id]);
  }
};

// Opérations CRUD pour Rentals
export const rentalRepository = {
  async getAll(): Promise<any[]> {
    return await db.getAllAsync(`
      SELECT r.*, u.name as user_name, c.brand, c.model 
      FROM rentals r
      LEFT JOIN users u ON r.user_id = u.id
      LEFT JOIN cars c ON r.car_id = c.id
      ORDER BY r.created_at DESC
    `);
  },

  async getByUserId(userId: number): Promise<any[]> {
    return await db.getAllAsync(`
      SELECT r.*, c.brand, c.model 
      FROM rentals r
      LEFT JOIN cars c ON r.car_id = c.id
      WHERE r.user_id = ?
      ORDER BY r.created_at DESC
    `, [userId]);
  },

  async create(rental: { user_id: number; car_id: number; start_date: string; end_date: string; total_price: number; status?: string }): Promise<number> {
    const result = await db.runAsync(
      'INSERT INTO rentals (user_id, car_id, start_date, end_date, total_price, status) VALUES (?, ?, ?, ?, ?, ?)',
      [rental.user_id, rental.car_id, rental.start_date, rental.end_date, rental.total_price, rental.status || 'active']
    );
    return result.lastInsertRowId;
  },

  async updateStatus(id: number, status: 'active' | 'completed' | 'cancelled'): Promise<void> {
    await db.runAsync('UPDATE rentals SET status = ? WHERE id = ?', [status, id]);
  },

  async delete(id: number): Promise<void> {
    await db.runAsync('DELETE FROM rentals WHERE id = ?', [id]);
  }
};

export default db;