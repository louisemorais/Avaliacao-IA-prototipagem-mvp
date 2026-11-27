export function notFound(_req, res) {
  res.status(404).json({
    success: false,
    message: 'O conteúdo solicitado não está disponível.',
    errors: []
  });
}
