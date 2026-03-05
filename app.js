import express from 'express'
import { sequelize, Book } from './models/index.js'

const app = express()
const PORT = process.env.PORT || 3333
app.use(express.json())

try {
  await sequelize.authenticate()
  console.log('DB connected')
} catch (err) {
  console.error('DB connected error:', err)
}

app.get('/books', async (req, res) => {
  try {
    const books = await Book.findAll()
    res.json(books)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/books', async (req, res) => {
  try {
    const { title, author, year } = req.body
    if (!title || !author || year === undefined) {
      return res.status(400).json({ error: 'title, author, year are required' })
    }

    const book = await Book.create({ title, author, year })
    res.status(201).json(book)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.put('/books/:id', async (req, res) => {
  try {
    const { id } = req.params
    const [updatedCount] = await Book.update(req.body, { where: { id } })

    if (updatedCount === 0) {
      return res.status(404).json({ error: 'Book not found' })
    }
    const updatedBook = await Book.findByPk(id)
    res.json(updatedBook)
  } catch (err) {
    res.status((500).json({ error: err.message }))
  }
})

app.delete('/book/:id', async (req, res) => {
  try {
    const { id } = req.params
    const deletedCount = await Book.destroy({ where: { id } })

    if (deletedCount === 0) {
      return res.status(404).json({ error: ' Book not found' })
    }
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () =>
  console.log(`Server is running on http:/localhost:${PORT}`),
)
