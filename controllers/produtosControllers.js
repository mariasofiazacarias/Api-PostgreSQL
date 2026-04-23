const produtoModel = require('../models/produtosModels'); 

exports.getProdutos = async (req, res) => { 
    try { 
        const produtos = await produtoModel.findAll(); 
        res.json(produtos);  
    } catch (err) { 
        console.error('Erro ao buscar produtos:', err); 
        res.status(500).json({ error: 'Erro interno ao buscar produtos' }); 
    } 
}; 

exports.createProduto = async (req, res) => { 
    const { nomeProd, preco, catProd, modelo, fabricante, estoque, locall } = req.body;  

    if (!nomeProd || preco === undefined || !catProd || !modelo || !fabricante || estoque === undefined || !locall) { 
        return res.status(400).json({ 
            error: 'Todos os campos (nomeProd, preco, catProd, modelo, fabricante, estoque, locall) são obrigatórios.' 
        }); 
    } 

    try { 
        const newProduto = await produtoModel.create(nomeProd, preco, catProd, modelo, fabricante, estoque, locall); 
        res.status(201).json(newProduto);  
    } catch (err) { 
        console.error('Erro ao criar produto:', err); 
        res.status(500).json({ error: 'Erro interno ao criar produto' }); 
    } 
}; 

exports.updateProduto = async (req, res) => { 
    const id = req.params.id;
    const { nomeProd, preco, catProd, modelo, fabricante, estoque, locall } = req.body; 

    if (!nomeProd || preco === undefined || !catProd || !modelo || !fabricante || estoque === undefined || !locall) { 
        return res.status(400).json({ error: 'Preencha todos os campos para atualizar o produto.' }); 
    } 

    try { 
        const updatedProduto = await produtoModel.update(id, nomeProd, preco, catProd, modelo, fabricante, estoque, locall); 
        if (!updatedProduto) { 
            return res.status(404).json({ error: 'Produto não encontrado.' }); 
        } 

        res.json(updatedProduto);  
    } catch (err) { 
        console.error('Erro ao atualizar produto:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar produto' }); 
    } 
}; 

exports.deleteProduto = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedProduto = await produtoModel.delete(id);
        
        if (!deletedProduto) {
            return res.status(404).json({ error: 'Produto não encontrado para exclusão.' });
        }
        
        res.json({ message: 'Produto removido com sucesso', produto: deletedProduto });
    } catch (err) {
        console.error('Erro ao deletar produto:', err);
        res.status(500).json({ error: 'Erro interno ao deletar produto' });
    }
};