// const price = document.getElementById('price');
// const total = document.getElementById('total');
// const btn = document.getElementById('btn');

const productPrice = 700;
// let totalPrice = 0;
// total.innerText = `Total price: 0`;
// price.innerText = `Product price: ${productPrice}`;
// btn.addEventListener('click', () => {
//     totalPrice += productPrice;
//     total.innerText = `Total price: ${totalPrice ?? 0}`;
// })

console.log(React);
console.log(ReactDOM);

function Products() {
    const [quantity, setQuantity] = React.useState(0);
    const handleAddToCart = () => {
        setQuantity(quantity + 1);
    };
    return (
        <div>
            <h1>Product cart 1</h1>
            <p id="price">Product price: { productPrice }</p>
            <p id="total">Total price: { quantity*productPrice}</p>
            <button onClick={handleAddToCart}>Add to Cart</button>
        </div>
    );
}
// const element = React.createElement('div', null, React.createElement('p', null, 'Hello'));
const root = document.getElementById('root');
ReactDOM.render(
    <>
        <Products />
        <Products />
    </>,
    root,
);

