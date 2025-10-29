
const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.get('/produtos/:pagina', (req, res) => {
  try {
    const pagina = parseInt(req.params.pagina);

    if (isNaN(pagina) || pagina < 1) {
      return res.status(400).json({ erro: 'Página inválida, por favor coloque um número válido' });
    }

    const dados = fs.readFileSync('produtos.json', 'utf8');
    const produtos = JSON.parse(dados);

    const produtosPorPagina = 10;
    const comeco = (pagina - 1) * produtosPorPagina;
    const final = comeco + produtosPorPagina;

    const produtosPagina = produtos.slice(comeco, final);

    if (produtosPagina.length === 0) {
      return res.status(404).json({ mensagem: 'Essa página não foi encontrada' });
    }

    res.json({
      pagina,
      totalProdutos: produtos.length,
      produtos: produtosPagina
    });

  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao ler o arquivo' });
  }
});

app.listen(PORT, () => {
  console.log( `Servidor rodando em http://localhost:${PORT}`);
});
