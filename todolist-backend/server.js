const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize ({
    dialect: 'sqlite',
    storage: './database.sqlite'
})
var db = {}

async function setupDB() {
    try {
        db.Task = sequelize.define('Task', {
            text: {
                type: DataTypes.STRING,
                allowNull: false
            },
        });

        await sequelize.sync({ force: true });
        await db.Task.create({ text: "Item-1" });
        await db.Task.create({ text: "Item-2 "});
        await db.Task.create({ text: "Item-3" });
        await db.Task.create({ text: "Item-4" });
        await db.Task.create({ text: "Item-5" });
    } catch (error) {
        console.error(error);
    }
}

async function startServer() {
    try {
        await setupDB();
        const port = 3001;
        const express = require('express');
        const app = express();
        app.use(express.json());
        app.get('/', (req, res) => {
            res.send('hello world');
        })

        // GET method - retrieve items
        app.get('/api/tasks', (req, res) => {
            db.Task.findAll().then(tasks => {
                res.json(tasks);
            })
        })

        // POST methos - create item
        app.post('/api/tasks', async(req, res) => {
            try {
                if (!req.body.text || req.body.text.trim() === "") {
                    return res.status(400).json({ error: "Task text is required" });
                }
                const task = await db.Task.create(req.body);
                res.status(201).json(task);
            } catch (error) {
                console.error(error);
                res.status(500).json({ error: "Internal server error" });
            }

        })

        // DELETE method - delete item
        app.delete('/api/tasks/:id', async (req, res) => {
            try {
                const deleted = await db.Task.destroy({
                    where: { 
                        id: req.params.id
                    }
                });
                if (!deleted) {
                    return res.status(404).json({ error: "Task not found" });
                }
                res.json({ message: "Task deleted successfully" });
            } catch (error) {
                console.error(error);
                res.status(500).json({ error: "Internal server error" });
            }
        });

        // PUT method - update item
        app.put('/api/tasks/:id', async (req, res) => {
            try {
                const task = await db.Task.findByPk(req.params.id); 
                if (!task) {
                    return res.status(404).json({ error: "Task not found" }); // ako ne postoji
                }

                if (!req.body.text || req.body.text.trim() === "") {
                    return res.status(400).json({ error: "Task text is required" }); // validacija
                }

                task.text = req.body.text; // ažuriramo
                await task.save(); // sačuvamo u bazi

                res.json(task); // vraćamo ažurirani task
            } catch (error) {
                console.error(error);
                res.status(500).json({ error: "Internal server error" });
            }
        });


        app.listen(port, () => {
            console.log(`App listening on port ${port}`);
        })
    } catch(error) {
            console.error(error);
    }
}

startServer();