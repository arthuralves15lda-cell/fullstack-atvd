// Importa a biblioteca mysql2 para conectar com o banco de dados
const mysql = require('mysql2');

// Carrega as variaveis de ambiente do arquivo .env
require('dotenv').config();

// Cria o pool de conexoes usando os dados do .env
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const db = pool.promise();

// Cria a tabela clientes automaticamente no banco se ela ainda nao existir
db.query(`
    CREATE TABLE IF NOT EXISTS clientes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(150) NOT NULL,
        email VARCHAR(150) NOT NULL,
        telefone VARCHAR(30),
        cpf VARCHAR(20),
        observacoes TEXT,
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
`).catch((erro) => {
    console.error('Erro ao criar tabela clientes:', erro);
});

// Exporta a conexao com suporte a Promises (async/await)
module.exports = db;
