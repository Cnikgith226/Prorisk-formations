import mysql from 'mysql2/promise'
import { URL } from 'url'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'

const dbUrl = new URL(process.env.DATABASE_URL || '')

const pool = mysql.createPool({
  host: dbUrl.hostname,
  port: parseInt(dbUrl.port) || 3306,
  user: dbUrl.username,
  password: dbUrl.password,
  database: dbUrl.pathname.slice(1),
  ssl: { rejectUnauthorized: true },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export async function query<T = any>(sql: string, params?: any[]): Promise<T[]> {
  const [rows] = await pool.execute(sql, params)
  return rows as T[]
}

export async function queryOne<T = any>(sql: string, params?: any[]): Promise<T | null> {
  const rows = await query<T>(sql, params)
  return rows[0] || null
}

/**
 * Initialise les tables de la base de données et crée le compte admin par défaut.
 */
export async function initDB() {
  try {
    // Table users
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(36) PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        first_name VARCHAR(100),
        last_name VARCHAR(100),
        stripe_customer_id VARCHAR(255),
        role VARCHAR(20) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `)

    // Table purchases
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS purchases (
        id VARCHAR(36) PRIMARY KEY,
        user_id VARCHAR(36) NOT NULL,
        type VARCHAR(20) NOT NULL,
        item_key VARCHAR(100) NOT NULL,
        stripe_session_id VARCHAR(255),
        stripe_subscription_id VARCHAR(255),
        amount INT,
        status VARCHAR(20) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP NULL,
        expires_at TIMESTAMP NULL
      )
    `)

    // Table newsletter
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS newsletter (
        id VARCHAR(36) PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        confirmed BOOLEAN DEFAULT FALSE,
        confirm_token VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Table formation_slides — contenu des formations pour l'admin
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS formation_slides (
        id VARCHAR(36) PRIMARY KEY,
        formation_key VARCHAR(100) NOT NULL,
        slide_index INT NOT NULL,
        title TEXT,
        content LONGTEXT,
        image_url VARCHAR(500),
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY unique_slide (formation_key, slide_index)
      )
    `)

    // Table articles — articles de ressources gérés via l'admin
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS articles (
        id VARCHAR(36) PRIMARY KEY,
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(500) NOT NULL,
        excerpt TEXT,
        content LONGTEXT NOT NULL,
        image_url VARCHAR(500),
        category VARCHAR(100),
        tags JSON,
        is_premium BOOLEAN DEFAULT TRUE,
        reading_time INT DEFAULT 5,
        published BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `)

    // Table scheduled_tasks — tâches planifiées (scraping, rappels, etc.)
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS scheduled_tasks (
        id VARCHAR(36) PRIMARY KEY,
        task_type VARCHAR(50) NOT NULL,
        frequency VARCHAR(20) NOT NULL,
        config JSON,
        enabled BOOLEAN DEFAULT FALSE,
        last_run TIMESTAMP NULL,
        next_run TIMESTAMP NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Table scrape_logs — logs de scraping
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS scrape_logs (
        id VARCHAR(36) PRIMARY KEY,
        task_type VARCHAR(50),
        status VARCHAR(20),
        items_count INT DEFAULT 0,
        error TEXT,
        started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP NULL
      )
    `)

    console.log('[db] Tables initialized')

    // Créer le compte admin par défaut s'il n'existe pas
    await createDefaultAdmin()
  } catch (err) {
    console.error('[db] init error:', err)
  }
}

/**
 * Crée le compte admin par défaut s'il n'existe pas déjà.
 */
async function createDefaultAdmin() {
  const adminEmail = 'contact@prorisk-formations.com'

  const existing = await queryOne<{ id: string }>(
    'SELECT id FROM users WHERE email = ?',
    [adminEmail]
  )

  if (existing) {
    console.log('[db] Admin user already exists')
    return
  }

  const passwordHash = await bcrypt.hash('AdminProrisk', 10)
  const id = uuidv4()

  await pool.execute(
    `INSERT INTO users (id, email, password_hash, first_name, last_name, role)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, adminEmail, passwordHash, 'Admin', 'Prorisk', 'admin']
  )

  console.log('[db] Default admin user created:', adminEmail)
}

export default pool
