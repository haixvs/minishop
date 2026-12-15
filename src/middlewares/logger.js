// Ghi log mỗi request: thời điểm, method và URL
const logger = (req, res, next) => {
  const time = new Date().toLocaleTimeString('vi-VN');
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
};

export default logger;
