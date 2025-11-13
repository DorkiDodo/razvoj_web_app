import mysql from 'mysql2/promise'

export const db = await mysql.createPool({
  host: 'ucka.veleri.hr',
  user: 'dsepic',
  password: '11',
  database: 'dsepic',
})
