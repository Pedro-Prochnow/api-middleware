export default function auth(req, res, next) {
  const { tipoUsuario } = req.body;

  if (tipoUsuario && tipoUsuario === 'ADM') {
    return next();
  }

  return res.status(401).send('Funcao nao permitida para esse usuario');
}