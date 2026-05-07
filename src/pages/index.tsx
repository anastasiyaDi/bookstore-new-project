import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '@/store/cartSlice';
import { setSubject } from '@/store/filterSlice';
import { RootState } from '@/store';

type Book = {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    imageLinks?: { thumbnail: string };
    description?: string;
    averageRating?: number;
    ratingsCount?: number;
  };
};

type HomeProps = {
  initialBooks: Book[];
};

// СЛАЙДЕР С КАРТИНКАМИ
function Slider() {
  const [current, setCurrent] = useState(0);
  const slides = [
    {
      id: 1,
      image: '/slides/slide1.jpg',
    },
    {
      id: 2,
      image: '/slides/slide2.jpg',
    },
    {
      id: 3,
      image: '/slides/slide3.jpg',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div style={sliderWrap}>
      <div style={slide}>
        <img
          src={slides[current].image}
          alt={slides[current].text}
          style={slideImage}
        />
        <div style={overlay}>
          <h2 style={slideText}>{slides[current].text}</h2>
        </div>
      </div>
      <div style={dots}>
        {slides.map((_, i) => (
          <span key={i} style={{ ...dot, opacity: current === i ? 1 : 0.3 }} />
        ))}
      </div>
    </div>
  );
}

// СПИСОК ЖАНРОВ
const genres = [
  { id: 'architecture', label: 'Architecture', value: 'architecture' },
  { id: 'art', label: 'Art & Fashion', value: 'art' },
  { id: 'biography', label: 'Biography', value: 'biography' },
  { id: 'business', label: 'Business', value: 'business' },
  { id: 'crafts', label: 'Crafts & Hobbies', value: 'crafts' },
  { id: 'drama', label: 'Drama', value: 'drama' },
  { id: 'fiction', label: 'Fiction', value: 'fiction' },
  { id: 'food', label: 'Food & Drink', value: 'food' },
  { id: 'health', label: 'Health & Wellbeing', value: 'health' },
  { id: 'history', label: 'History & Politics', value: 'history' },
  { id: 'humor', label: 'Humor', value: 'humor' },
  { id: 'poetry', label: 'Poetry', value: 'poetry' },
  { id: 'psychology', label: 'Psychology', value: 'psychology' },
  { id: 'science', label: 'Science', value: 'science' },
  { id: 'technology', label: 'Technology', value: 'technology' },
  { id: 'travel', label: 'Travel & Maps', value: 'travel' },
];

// Компонент звёздного рейтинга
function RatingStars({ rating, count }: { rating?: number; count?: number }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} style={{ color: i < (rating || 0) ? '#f5c518' : '#ddd' }}>★</span>
  ));

  return (
    <div style={ratingWrap}>
      {stars}
      <span style={reviewCount}>{count || 0} review</span>
    </div>
  );
}

export default function Home({ initialBooks }: HomeProps) {
  const dispatch = useDispatch();
  const { subject } = useSelector((state: RootState) => state.filter);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { items } = useSelector((state: RootState) => state.cart);

  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchFiltered = async () => {
      if (!subject) {
        setBooks(initialBooks);
        return;
      }
      setLoading(true);
      const res = await fetch(`/api/books?subject=${subject}`);
      const data = await res.json();
      setBooks(data.items || []);
      setLoading(false);
    };

    fetchFiltered();
  }, [subject, initialBooks]);

  const handleToggleCart = (book: Book) => {
    if (!isAuthenticated) {
      alert('Войдите в профиль, чтобы добавить книгу в корзину');
      return;
    }

    const isInCart = items.some((item) => item.id === book.id);
    if (isInCart) {
      dispatch(removeFromCart(book.id));
    } else {
      dispatch(
        addToCart({
          id: book.id,
          title: book.volumeInfo.title,
          author: book.volumeInfo.authors?.join(', ') || 'Неизвестный автор',
          price: Math.floor(Math.random() * 15) + 4,
          quantity: 1,
          image: book.volumeInfo.imageLinks?.thumbnail || '',
        })
      );
    }
  };

  return (
    <div style={page}>
      <Slider />

      <div style={contentWrap}>
        {/* Вертикальный список жанров */}
        <aside style={sidebar}>
          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => dispatch(setSubject(genre.value))}
              style={{
                ...genreItem,
                ...(subject === genre.value ? genreActive : {}),
              }}
            >
              {subject === genre.value && <span style={activeDot} />}
              {genre.label}
            </button>
          ))}
        </aside>

        {/* Каталог книг с 2-колоночной сеткой */}
        <main style={catalog}>
          <h1 style={heading}>Каталог книг</h1>

          {loading ? (
            <p>Загрузка...</p>
          ) : (
            <div style={grid}>
              {books.map((book) => {
                const isInCart = items.some((item) => item.id === book.id);
                return (
                  <div key={book.id} style={bookCard}>
                    {/* Обложка книги */}
                    <div style={coverWrap}>
                      <img
                        src={book.volumeInfo.imageLinks?.thumbnail || ''}
                        alt={book.volumeInfo.title}
                        style={coverImage}
                      />
                    </div>

                    {/* Информация о книге */}
                    <div style={infoWrap}>
                      <p style={author}>{book.volumeInfo.authors?.join(', ') || 'Неизвестный автор'}</p>
                      <h3 style={title}>{book.volumeInfo.title}</h3>

                      <RatingStars
                        rating={book.volumeInfo.averageRating}
                        count={book.volumeInfo.ratingsCount}
                      />

                      <p style={description}>
                        {book.volumeInfo.description?.slice(0, 80) || 'Описание отсутствует'}...
                      </p>

                      <p style={price}>${Math.floor(Math.random() * 15) + 4}.99</p>

                      <button
                        style={isInCart ? inCartBtn : buyBtn}
                        onClick={() => handleToggleCart(book)}
                      >
                        {isInCart ? 'IN THE CART' : 'BUY NOW'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// Серверный рендер
export async function getServerSideProps() {
  try {
    const res = await fetch(
      'https://www.googleapis.com/books/v1/volumes?q=books&maxResults=12'
    );
    if (!res.ok) throw new Error('API не ответил');
    const data = await res.json();
    return {
      props: {
        initialBooks: data.items || [],
      },
    };
  } catch (err) {
    console.error('Ошибка загрузки книг:', err);
    return {
      props: {
        initialBooks: [],
      },
    };
  }
}

// СТИЛИ ПО МАКЕТУ
const page = { maxWidth: '1200px', margin: '0 auto', padding: '0 20px' };

const sliderWrap = { margin: '20px 0' };
const slide = {
  position: 'relative' as const,
  height: '100%',
  borderRadius: '12px',
  overflow: 'hidden',
};
const slideImage = {
  width: '100%',
  height: '100%',
  objectFit: 'cover' as const,
};
const overlay = {
  position: 'absolute' as const,
  bottom: '0',
  left: '0',
  right: '0',
  padding: '24px',
  background: 'linear-gradient(transparent, rgba(0,0,0,0.6))',
  color: '#fff',
};
const slideText = { fontSize: '24px', fontWeight: 600, margin: '0' };
const dots = {
  display: 'flex',
  justifyContent: 'center',
  gap: '8px',
  marginTop: '10px',
};
const dot = {
  width: '10px',
  height: '10px',
  borderRadius: '50%',
  backgroundColor: '#222',
};

// Стили для списка жанров
const contentWrap = {
  display: 'flex' as const,
  gap: '40px',
  marginTop: '30px',
};

const sidebar = {
  width: '240px',
  flexShrink: 0,
  background: '#f3f3f9',
  padding: '24px',
  borderRadius: '8px',
};

const genreItem = {
  display: 'flex' as const,
  alignItems: 'center' as const,
  gap: '12px',
  width: '100%',
  textAlign: 'left' as const,
  background: 'transparent',
  border: 'none',
  fontSize: '18px',
  color: '#666',
  padding: '8px 0',
  cursor: 'pointer',
  transition: 'color 0.2s',
};

const genreActive = {
  color: '#222',
  fontWeight: 600,
};

const activeDot = {
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  backgroundColor: '#7a5af8',
};

// Стили для карточек книг (2 колонки)
const catalog = { flex: 1 };
const heading = { fontSize: '22px', fontWeight: 600, marginBottom: '20px' };

// Ключевое изменение: 2 колонки вместо одной
const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '30px',
};

const bookCard = {
  display: 'flex' as const,
  gap: '20px',
  alignItems: 'flex-start',
};

const coverWrap = {
  width: '160px',
  flexShrink: 0,
};

const coverImage = {
  width: '100%',
  height: 'auto',
  borderRadius: '4px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
};

const infoWrap = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '8px',
  paddingTop: '5px',
};

const author = {
  fontSize: '14px',
  color: '#666',
  margin: 0,
};

const title = {
  fontSize: '18px',
  fontWeight: 700,
  margin: 0,
};

const ratingWrap = {
  display: 'flex' as const,
  alignItems: 'center' as const,
  gap: '6px',
  fontSize: '16px',
  color: '#f5c518',
};

const reviewCount = {
  fontSize: '14px',
  color: '#666',
};

const description = {
  fontSize: '14px',
  color: '#666',
  lineHeight: 1.4,
  margin: '6px 0',
};

const price = {
  fontSize: '18px',
  fontWeight: 700,
  color: '#222',
  margin: '6px 0',
};

const buyBtn = {
  border: '1px solid #7a5af8',
  background: '#fff',
  color: '#7a5af8',
  padding: '10px 24px',
  borderRadius: '4px',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
  width: 'fit-content',
};

const inCartBtn = {
  border: '1px solid #ddd',
  background: '#fff',
  color: '#666',
  padding: '10px 24px',
  borderRadius: '4px',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
  width: 'fit-content',
};