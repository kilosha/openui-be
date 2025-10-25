import express from "express";
import cors from "cors";
import users from "./users.js";

const app = express();
const port = 3000;

app.use(cors());

app.get("/users", (req, res) => {
    const shortInfo = users.map(
        ({ id, fullname, email, phone, address, jobTitle }) => {
            return {
                id,
                fullname,
                email,
                phone,
                address,
                jobTitle
            };
        }
    );
    res.send(shortInfo);
});

app.get("/users/:id", (req, res) => {
    const user = users.find((user) => user.id === req.params.id);
    res.send(user);
});

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`);
});
