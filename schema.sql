CREATE TABLE users(
    id varchar(50) PRIMARY KEY,
    user varchar(50) NOT NULL UNIQUE,
    email varchar(50) NOT NULL UNIQUE,
    password varchar(50) NOT NULL
)
