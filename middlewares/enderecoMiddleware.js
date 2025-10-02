function validaDadosEndereco(req, res, next) {
  const { rua, bairro, cidade, estado, cep } = req.body;

  if (!rua || !bairro || !cidade || !estado || !cep) {
    return res.status(400).send('Todos os campos obrigatórios devem ser preenchidos.');
  }

  next();
}

module.exports = validaDadosEndereco;
