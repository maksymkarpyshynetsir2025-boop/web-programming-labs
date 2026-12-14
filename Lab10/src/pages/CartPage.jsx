
import { useSelector, useDispatch } from 'react-redux';
import PrimaryButton from '../components/PrimaryButton';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from '../redux/actions';

function CartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const totalPrice = cart.reduce(
    (sum, item) => sum + (Number(item.unlockCost) || 0) * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <section className="detail-page">
        <div className="detail-card cart-page-card">
          <div className="detail-info">
            <h1>Кошик порожній</h1>
            <p className="desc">
              Додай зразки з бестіарію, щоб побачити їх тут.
            </p>
            <PrimaryButton to="/bestiary">
              Перейти до бестіарію
            </PrimaryButton>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="detail-page">
      <div className="detail-card cart-page-card">
        <div className="detail-info">
          <h1>Кошик</h1>

          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.cartItemId}>
                <div className="cart-item-image">
                  {item.image && (
                    <img src={item.image} alt={item.name} />
                  )}
                </div>

                <div className="cart-item-info">
                  <h2>{item.name}</h2>
                  <p className="latin">{item.latin}</p>

                  <p className="desc">
                    Сила: {item.selectedStats.power} |
                    Швидкість: {item.selectedStats.speed} |
                    Витривалість: {item.selectedStats.endurance}
                  </p>

                  <p className="desc">
                    Ціна: {item.unlockCost} балів
                  </p>

                  <div className="cart-quantity">
                    <button
                      type="button"
                      className="btn"
                      onClick={() =>
                        dispatch(decreaseQuantity(item.cartItemId))
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      className="btn"
                      onClick={() =>
                        dispatch(increaseQuantity(item.cartItemId))
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn"
                    onClick={() =>
                      dispatch(removeFromCart(item.cartItemId))
                    }
                  >
                    Видалити
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="cart-total">
            <h2>Загальна сума: {totalPrice} балів</h2>
          </div>

          <PrimaryButton to="/bestiary">
            Продовжити перегляд
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}

export default CartPage;
