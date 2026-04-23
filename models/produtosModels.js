const pool = require('../db');

exports.findAll = async () => { 
    const text = 'SELECT id, nomeProd, preco, catProd, modelo, fabricante, estoque, locall FROM produtosinfo ORDER BY id'; 
    const result = await pool.query(text); 
    return result.rows;  
};

exports.create = async (nomeProd, preco, catProd, modelo, fabricante, estoque, locall) => { 
    const text = `
        INSERT INTO produtosinfo(nomeProd, preco, catProd, modelo, fabricante, estoque, locall) 
        VALUES($1, $2, $3, $4, $5, 6$, 7$) 
        RETURNING *`; 
    const values = [nomeProd, preco, catProd, modelo, fabricante, estoque, locall];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

exports.update = async (id, nomeProd, preco, catProd, modelo, fabricante, estoque, locall) => {
    const text = `
        UPDATE produtosinfo 
        SET nomeProd = $1, preco = $2, catProd = $3, modelo = $4, fabricante = $5, estoque = $6, locall = $7
        WHERE id = $8 
        RETURNING *`;
    const values = [nomeProd, preco, catProd, modelo, fabricante, estoque, locall, id];
    const result = await pool.query(text, values);
    return result.rows[0]; 
};

exports.delete = async (id) => {
    const text = 'DELETE FROM produtosinfo WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; 
    
};
