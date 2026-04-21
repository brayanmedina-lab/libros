const libros = [
  {
    id: 1,
    titulo: 'Harry Potter y la piedra filosofal',
    autor: 'J.K. Rowling',
    precio: 29.99,
    descripcion: 'El primer libro de la saga de Harry Potter',
    stock: 50,
    imagen: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300',
    categoria: 'Fantasía',
  },
  {
    id: 2,
    titulo: 'El Señor de los Anillos',
    autor: 'J.R.R. Tolkien',
    precio: 39.99,
    descripcion: 'La obra maestra de la literatura fantástica',
    stock: 30,
    imagen: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300',
    categoria: 'Fantasía',
  },
  {
    id: 3,
    titulo: '1984',
    autor: 'George Orwell',
    precio: 19.99,
    descripcion: 'Distopía clásica sobre un régimen totalitario',
    stock: 45,
    imagen: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=300',
    categoria: 'Ciencia Ficción',
  },
  {
    id: 4,
    titulo: 'Don Quijote de la Mancha',
    autor: 'Miguel de Cervantes',
    precio: 24.99,
    descripcion: 'La obra fundamental de la literatura española',
    stock: 40,
    imagen: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300',
    categoria: 'Clásico',
  },
  {
    id: 5,
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
    precio: 27.99,
    descripcion: 'Magical realism masterpiece',
    stock: 35,
    imagen: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=300',
    categoria: 'Realismo Mágico',
  },
];

let nextId = 6;

const db = {
  libros,
  usuarios: [],
  ordenes: [],
  nextId,
};

module.exports = db;
