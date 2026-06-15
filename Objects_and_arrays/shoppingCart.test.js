const { addToCart } = require('./shoppingCart');

describe('Shopping Cart', () => {
    test('Adds an item to the cart', () => {
        const cart = [];
        const item = { name: 'Laptop', price: 1000, quantity: 1 };
        const updatedCart = addToCart(cart, item);
        expect(updatedCart).toContain(item);
    });
        test('empty cart', () => {
        expect(addToCart([], 'Milk'))
            .toEqual(['Milk']);
    });

    test('existing items', () => {
        expect(addToCart(['Bread'], 'Milk'))
            .toEqual(['Bread','Milk']);
    });

    test('duplicate items', () => {
        expect(addToCart(['Milk'], 'Milk'))
            .toEqual(['Milk','Milk']);
    });
});