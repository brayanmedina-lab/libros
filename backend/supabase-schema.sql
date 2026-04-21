-- SQL para crear las tablas en Supabase

-- Tabla de usuarios
CREATE TABLE Usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de libros
CREATE TABLE libros (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    autor VARCHAR(255) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    descripcion TEXT,
    stock INTEGER DEFAULT 0,
    imagen TEXT,
    categoria VARCHAR(100),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de órdenes de compra
CREATE TABLE ordenes_compra (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(50) DEFAULT 'completada',
    total DECIMAL(10, 2) NOT NULL DEFAULT 0
);

-- Tabla de detalle de órdenes (libros específicos de cada orden)
-- orden_id: referencia a la orden de compra
-- libro_id: referencia al libro adquirido
-- cantidad: número de copias compradas
-- precio_unitario: precio al momento de la compra
-- subtotal: cantidad * precio_unitario
CREATE TABLE detalle_orden (
    id SERIAL PRIMARY KEY,
    orden_id INTEGER REFERENCES ordenes_compra(id) ON DELETE CASCADE,
    libro_id INTEGER REFERENCES libros(id),
    titulo VARCHAR(255) NOT NULL,
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL
);

-- Índices para optimizar consultas
CREATE INDEX idx_detalle_orden_orden_id ON detalle_orden(orden_id);
CREATE INDEX idx_detalle_orden_libro_id ON detalle_orden(libro_id);
CREATE INDEX idx_ordenes_usuario_id ON ordenes_compra(usuario_id);

-- Datos de ejemplo para libros
INSERT INTO libros (titulo, autor, precio, descripcion, stock, imagen, categoria) VALUES
('Harry Potter y la piedra filosofal', 'J.K. Rowling', 29.99, 'El primer libro de la saga de Harry Potter', 50, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300', 'Fantasía'),
('El Señor de los Anillos', 'J.R.R. Tolkien', 39.99, 'La obra maestra de la literatura fantástica', 30, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300', 'Fantasía'),
('1984', 'George Orwell', 19.99, 'Distopía clásica sobre un régimen totalitario', 45, 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=300', 'Ciencia Ficción'),
('Don Quijote de la Mancha', 'Miguel de Cervantes', 24.99, 'La obra fundamental de la literatura española', 40, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300', 'Clásico'),
('Cien años de soledad', 'Gabriel García Márquez', 27.99, 'Magical realism masterpiece', 35, 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=300', 'Realismo Mágico');
