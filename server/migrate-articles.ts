/**
 * Migration des articles depuis le fichier data TS vers la BDD
 * Importe les 47 articles de src/data/articles.ts et les insère dans la table articles
 * Exécuté automatiquement au démarrage du serveur (après initDB)
 */

import { pool } from './db'
import { articles } from '../src/data/articles'
import type { RowDataPacket } from 'mysql2'

export async function migrateArticles(): Promise<number> {
  let migrated = 0

  for (const article of articles) {
    try {
      // Vérifier si l'article existe déjà (par slug)
      const [existing] = await pool.query<RowDataPacket[]>(
        'SELECT id FROM articles WHERE slug = ?',
        [article.slug]
      )

      if (existing.length > 0) {
        // Article déjà existant, on skip pour ne pas écraser les modifications admin
        continue
      }

      // Mapper les champs du TS vers la structure BDD
      const id = crypto.randomUUID()
      const tags = article.thematic ? JSON.stringify([article.thematic]) : null
      const readingTime = Math.max(3, Math.ceil(article.content.length / 1500)) // Estimation basée sur la longueur

      await pool.query(
        `INSERT INTO articles (id, slug, title, excerpt, content, image_url, category, tags, is_premium, reading_time, published, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          id,
          article.slug,
          article.title,
          article.excerpt,
          article.content,
          article.coverImageUrl || null,
          article.category,
          tags,
          article.isPremium ? 1 : 0,
          readingTime,
          article.isPublished ? 1 : 0,
        ]
      )

      migrated++
    } catch (err) {
      console.error(`[Migration] Erreur pour l'article "${article.slug}":`, err)
    }
  }

  return migrated
}
