import express from 'express'
import cors from 'cors'
import { db } from './db.js'

const app = express()
app.use(cors())
app.use(express.json({ limit: '10mb' })) //Povećanje limita za slanje slike
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

//Dohvaćivanje knjiga iz bp
app.get('/api/knjige', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Knjiga')
  res.json(rows)
})

//Dodavanje novih knjiga u bp
app.post('/api/knjige', async (req, res) => {
  console.log('REQ BODY:', req.body)
  const { naslov, autor, opis, slika, status } = req.body

  const slikaData = slika || null

  try {
    const [result] = await db.query(
      'INSERT INTO Knjiga (naslov, autor, opis, slika, status) VALUES (?, ?, ?, ?, ?)',
      [naslov, autor, opis, slikaData, status],
    )
    res.json({ id: result.insertId, naslov, autor, opis, slikaUrl: slikaData, status })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Greška pri spremanju knjige' })
  }
})

app.delete('/api/knjige/:id', async (req, res) => {
  const { id } = req.params
  try {
    const [result] = await db.query('DELETE FROM Knjiga WHERE id = ?', [id])
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Knjiga nije pronađena' })
    }
    res.json({ message: 'Knjiga obrisana' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Greška pri brisanju knjige' })
  }
})

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Server je pokrenut na portu ${PORT}`)
})
