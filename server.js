const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.json({ mensagem: 'deve estar funcionando' })
})
app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000')
})