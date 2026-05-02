import express from 'express'

const app = express();
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
]


app.get('/', (req, res) => {
  res.status(200).send("Hallo friend, welcome to my server")
})

app.get('/about', (req, res) => {
  res.send("About page")
})

app.get("/users", (req, res) => {
  res.json(users)
})

app.post("/users", (req, res) => {
  const { params: { id} } = req
  const parsedId = parseInt(id)
  const foundUser = users.find(user => user.id === parsedId)

  if (foundUser) {
    res.json(foundUser)
  } else {
    res.status(404).send("User not found")
  }
})

const port = process.env.PORT || 3000;

app.listen( port, () => {
  console.log(`Server is running on port ${port}`)
})