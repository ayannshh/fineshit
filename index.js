const { faker } = require('@faker-js/faker');
const mysql = require('mysql');
const express = require('express');
const app = express();
const port = 8080;

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '9555901761',
    database: 'app'
});

let getRandomUser = () => {
    return {
        id: faker.string.uuid(),
        user: faker.person.fullName(), 
        email: faker.internet.email(),
        password: faker.internet.password() 
    };
};

app.get('/', (req, res) => {
let q = `SELECT count(*) as total FROM users`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            console.log(result);
            res.send(result);
        });
    } catch (err) {
        console.log(err);
        res.send('Error occurred while fetching data');
    }
});

app.listen(8080, () => {
    console.log(`Listening on port 8080`);
});