// Единая отправка ошибки клиенту: ошибки данных -> 400/409, остальные -> 500
module.exports = (err, res, defaultMessage) => {
  let status = 500;
  if (err.name === "SequelizeValidationError" || err.name === "SequelizeDatabaseError") status = 400;
  if (err.name === "SequelizeUniqueConstraintError" || err.name === "SequelizeForeignKeyConstraintError") status = 409;
  const message = err.errors && err.errors.length
    ? err.errors.map((e) => e.message).join("; ")
    : err.message || defaultMessage;
  res.status(status).send({ message });
};
