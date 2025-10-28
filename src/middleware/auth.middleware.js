// Este middleware protege el microservicio
export const validateInternalApiKey = (req, res, next) => {
  // Leemos la clave de los headers (usamos 'x-api-key' como en el informe)
  const apiKey = req.headers['x-api-key'];
  
  // Leemos la clave que guardamos en nuestro archivo .env
  const expectedKey = process.env.INTERNAL_API_KEY;

  if (!apiKey || apiKey !== expectedKey) {
    console.warn('[Notify MS] Intento de acceso denegado (API Key inválida)');
    return res.status(401).json({ error: 'Acceso no autorizado' });
  }

  // Si la clave es válida, permitimos que la petición continúe al controlador
  next();
};