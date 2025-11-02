// Test database connection script
// Run with: node test-db-connection.js

const { PrismaClient } = require('@prisma/client');

async function testConnection() {
  const prisma = new PrismaClient();
  
  try {
    console.log('Testing database connection...');
    
    // Test basic connection
    await prisma.$connect();
    console.log('✅ Database connection successful!');
    
    // Test a simple query
    const result = await prisma.$queryRaw`SELECT 1 as test`;
    console.log('✅ Database query test successful!');
    console.log('Result:', result);
    
    // Check if tables exist
    const tables = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `;
    console.log('📋 Available tables:', tables);
    
  } catch (error) {
    console.error('❌ Database connection failed:');
    console.error('Error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Possible solutions:');
      console.log('1. Make sure PostgreSQL is running');
      console.log('2. Check if the database exists');
      console.log('3. Verify the connection string in .env');
    }
    
    if (error.code === 'P1001') {
      console.log('\n💡 Database server is not reachable:');
      console.log('1. Check if PostgreSQL is installed and running');
      console.log('2. Verify the host and port in DATABASE_URL');
      console.log('3. Check firewall settings');
    }
    
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
