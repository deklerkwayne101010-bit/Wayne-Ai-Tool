const { Pool } = require('pg')
require('dotenv').config()

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
})

async function testConnection() {
  console.log('🔄 Testing Neon database connection...')

  try {
    // Test basic connection
    const result = await pool.query('SELECT NOW() as current_time, version() as postgres_version')
    console.log('✅ Neon connection successful!')
    console.log('📅 Current time:', result.rows[0].current_time)
    console.log('🐘 PostgreSQL version:', result.rows[0].postgres_version)

    // Test schema existence
    const schemaResult = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `)

    console.log('📋 Tables in database:')
    if (schemaResult.rows.length === 0) {
      console.log('   No tables found. Run the schema migration first.')
    } else {
      schemaResult.rows.forEach(row => {
        console.log(`   - ${row.table_name}`)
      })
    }

    // Test a simple query if tables exist
    if (schemaResult.rows.some(row => row.table_name === 'users')) {
      const userCount = await pool.query('SELECT COUNT(*) as user_count FROM users')
      console.log(`👥 Users in database: ${userCount.rows[0].user_count}`)
    }

  } catch (error) {
    console.error('❌ Neon connection failed:', error.message)

    if (error.code === 'ECONNREFUSED') {
      console.error('💡 Check your DATABASE_URL and ensure Neon database is running')
    } else if (error.code === '42P01') {
      console.error('💡 Table does not exist. Run schema migration first.')
    } else if (error.message.includes('ssl')) {
      console.error('💡 SSL connection issue. Try adding ?sslmode=require to your DATABASE_URL')
    }
  } finally {
    await pool.end()
    console.log('🔌 Database connection closed')
  }
}

// Health check function
async function healthCheck() {
  const client = await pool.connect()
  try {
    await client.query('SELECT 1')
    return true
  } catch (error) {
    return false
  } finally {
    client.release()
  }
}

if (require.main === module) {
  testConnection()
}

module.exports = { testConnection, healthCheck }