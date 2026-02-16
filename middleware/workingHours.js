/**
 * Middleware personnalisé : vérifie que la requête arrive pendant les heures de travail.
 * Application disponible du lundi au vendredi, de 9h à 17h.
 */
function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay();   // 0 = dimanche, 1 = lundi, ..., 6 = samedi
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;  // lundi à vendredi
  const isWorkingHour = hour >= 9 && hour < 17;  // 9h à 16h59

  if (isWeekday && isWorkingHour) {
    next();
  } else {
    res.status(503).render('closed', {
      title: 'Hors service',
      day,
      hour,
      message: "L'application est disponible du lundi au vendredi, de 9h à 17h."
    });
  }
}

module.exports = workingHoursMiddleware;
