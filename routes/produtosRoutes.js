const express = require('express'); 
const router = express.Router(); 
const produtoController = require('../controllers/produtosControllers'); 

router.get('/', produtoController.getProdutos); 

// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/', produtoController.createProduto); 

// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/:id', produtoController.updateProduto); 

// Remove um usuário pelo ID
router.delete('/:id', produtoController.deleteProduto); 

module.exports = router;