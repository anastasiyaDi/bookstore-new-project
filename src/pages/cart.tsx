import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { removeFromCart, updateQuantity } from '@/store/cartSlice';

export default function Cart() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isAuthenticated) {
    return (
      <div style={center}>
        <h1 style={pageTitle}>SHOPPING CART</h1>
        <p>Войдите в профиль, чтобы увидеть корзину</p>
      </div>
    );
  }

  return (
    <div style={page}>
      <h1 style={pageTitle}>SHOPPING CART</h1>

      {items.length === 0 ? (
        <p style={emptyText}>Корзина пуста. Добавьте книги с главной страницы!</p>
      ) : (
        <>
          {/* Заголовки таблицы */}
          <div style={headerRow}>
            <span style={headerCol}>ITEM</span>
            <span style={headerCol}>QUANTITY</span>
            <span style={headerCol}>PRICE</span>
            <span style={headerCol}>DELIVERY</span>
          </div>

          {/* Список товаров */}
          {items.map((item) => (
            <div key={item.id} style={cartRow}>
              {/* Информация о книге */}
              <div style={itemInfo}>
                {item.image && (
                  <img src={item.image} alt={item.title} style={cover} />
                )}
                <div>
                  <h3 style={itemTitle}>{item.title}</h3>
                  <p style={itemAuthor}>{item.author}</p>
                  <div style={ratingWrap}>
                    {'★'.repeat(4)}{'☆'.repeat(1)}
                    <span style={reviewCount}>353 reviews</span>
                  </div>
                </div>
              </div>

              {/* Количество */}
              <div style={quantityWrap}>
                <button
                  style={qtyBtn}
                  onClick={() => dispatch(updateQuantity({ id: item.id, change: -1 }))}
                >
                  −
                </button>
                <span style={qtyNumber}>{item.quantity}</span>
                <button
                  style={qtyBtn}
                  onClick={() => dispatch(updateQuantity({ id: item.id, change: 1 }))}
                >
                  +
                </button>
              </div>

              {/* Цена */}
              <span style={priceCol}>${(item.price * item.quantity).toFixed(2)}</span>

              {/* Доставка */}
              <span style={deliveryCol}>Shipping: delivery</span>
            </div>
          ))}

          {/* Итого и кнопка Checkout */}
          <div style={totalWrap}>
            <h2 style={totalText}>TOTAL PRICE: ${totalPrice.toFixed(2)}</h2>
            <button style={checkoutBtn}>CHECKOUT</button>
          </div>
        </>
      )}
    </div>
  );
}

// Стили по макету
const page = {
  maxWidth: '1000px',
  margin: '40px auto',
  padding: '0 20px',
};

const center = {
  textAlign: 'center' as const,
  marginTop: '60px',
};

const pageTitle = {
  fontSize: '24px',
  fontWeight: 700,
  marginBottom: '30px',
};

const emptyText = {
  textAlign: 'center' as const,
  color: '#666',
  fontSize: '16px',
};

const headerRow = {
  display: 'grid',
  gridTemplateColumns: '3fr 1fr 1fr 1fr',
  marginBottom: '20px',
  fontSize: '12px',
  textTransform: 'uppercase' as const,
  color: '#666',
  fontWeight: 500,
};

const headerCol = { textAlign: 'center' as const };

const cartRow = {
  display: 'grid',
  gridTemplateColumns: '3fr 1fr 1fr 1fr',
  alignItems: 'center',
  marginBottom: '25px',
  gap: '10px',
};

const itemInfo = {
  display: 'flex' as const,
  gap: '15px',
  alignItems: 'flex-start',
};

const cover = {
  width: '80px',
  height: 'auto',
  borderRadius: '4px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
};

const itemTitle = {
  fontSize: '16px',
  fontWeight: 600,
  margin: 0,
};

const itemAuthor = {
  fontSize: '14px',
  color: '#666',
  margin: '4px 0 0 0',
};

const ratingWrap = {
  display: 'flex' as const,
  alignItems: 'center' as const,
  gap: '6px',
  fontSize: '14px',
  color: '#f5c518',
  marginTop: '6px',
};

const reviewCount = {
  color: '#666',
  fontSize: '12px',
};

const quantityWrap = {
  display: 'flex' as const,
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
  border: '1px solid #eee',
  width: '120px',
  margin: '0 auto',
};

const qtyBtn = {
  background: 'transparent',
  border: 'none',
  fontSize: '20px',
  padding: '8px 12px',
  cursor: 'pointer',
};

const qtyNumber = {
  padding: '8px 12px',
  fontSize: '16px',
};

const priceCol = {
  textAlign: 'center' as const,
  fontSize: '18px',
  fontWeight: 600,
};

const deliveryCol = {
  textAlign: 'center' as const,
  fontSize: '14px',
  color: '#666',
};

const totalWrap = {
  marginTop: '40px',
  display: 'flex' as const,
  flexDirection: 'column' as const,
  alignItems: 'flex-start',
  gap: '20px',
};

const totalText = {
  fontSize: '20px',
  fontWeight: 700,
  margin: 0,
};

const checkoutBtn = {
  border: '1px solid #7a5af8',
  background: '#fff',
  color: '#7a5af8',
  padding: '12px 32px',
  borderRadius: '4px',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
};