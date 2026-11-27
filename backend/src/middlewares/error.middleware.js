export function errorHandler(error, _req, res, _next) {
  const requestedStatus = Number.isInteger(error.statusCode)
    ? error.statusCode
    : Number.isInteger(error.status)
      ? error.status
      : 500;
  const statusCode = requestedStatus >= 400 && requestedStatus <= 599 ? requestedStatus : 500;
  const safeMessages = {
    400: 'Não foi possível processar a solicitação.',
    404: 'O conteúdo solicitado não está disponível.',
    413: 'A solicitação excede o limite permitido.',
    500: 'Não foi possível concluir a solicitação.'
  };

  if (statusCode >= 500) {
    console.error('Erro interno da API:', error);
  }

  return res.status(statusCode).json({
    success: false,
    message: safeMessages[statusCode] ?? 'Não foi possível processar a solicitação.',
    errors: []
  });
}
