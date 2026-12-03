import express from "express";
import { client } from "@repo/db/client";

const app = express();
const port = 3000;

app.use(express.json()); // Middleware to parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded request bodies

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})

//home route
app.get("/", (req, res) => {
    res.send("Welcome to the Express server!");
})

//Todo logic
app.get("/users", async (req, res) => {
    try {
        const users = await client.user.findMany();
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});


app.post("/users", async (req, res) => {
    const { name, email } = await req.body;
    try {
        const newUser = await client.user.create({
            data: { name, email }
        });
        res.status(201).json(newUser);
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.get("/todos", async (req, res) => {
    try {
        const todos = await client.todos.findMany();
        res.json(todos);
    } catch (error) {
        console.error("Error fetching todos:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.post("/todos", async (req, res) => {
    const { title, completed, userId } = req.body;
    try {
        const newTodo = await client.todos.create({
            data: {
                title,
                completed,
                user: {
                    connect: {
                        id: userId
                    }
                }
            }
        });
        res.status(201).json(newTodo);
    } catch (error) {
        console.error("Error creating todo:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});
