export const handlePushNotification = async (req, res) => {
  try {
    const { userId, title, body } = req.body;

    if (!userId || !title || !body) {
      return res.status(400).json({ error: 'Faltan campos: userId, title, body' });
    }

    console.log(`[Notify MS] Petición recibida para notificar a: ${userId}`);
    console.log(`[Notify MS] Título: ${title}`);

    console.log('[Notify MS] Simulación: Llamando a FCM...');
    console.log('[Notify MS] Simulación: FCM respondió OK.');
    return res.status(200).json({
      message: 'Notificación procesada por Notify-MS',
      status: 'simulated_sent',
      data: req.body
    });

  } catch (error) {
    console.error('[Notify MS] Error en el controlador:', error.message);
    return res.status(500).json({
      error: 'Error interno en el microservicio de notificaciones.',
    });
  }
};