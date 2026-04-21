const jwtConfig = {
  secret: process.env.JWT_SECRET || 'mi-secreto-tienda-libros-2024',
  expiresIn: '24h',
};

module.exports = jwtConfig;
