function CalcularDesconto (valorProduto, desconto) {
   const resultado = valorProduto * (desconto / 100);
   const valorAtualizado = valorProduto - resultado;
   return valorAtualizado;
}

module.exports = {
   CalcularDesconto
}