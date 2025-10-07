# Demo Orienté objet

## Exemple de prototype - Ultra simple en JS (EcmaScript ES5)
```js
// Création du prototye "Product"
function Product(name, price) {
    this.name = name;
    this.price = price;
}

// Instance
const p1 = new Product('Test', 42);
// Product {name: 'Test', price: 42}

// Ajout d'une méthode au prototype "Product"
Product.prototype.getPriceWithVAT = function() {
    return this.price * 1.21;
}

p1.getPriceWithVAT()
// 50.82
```
## Exemple de prototype - EcmaScript ES2015+
```js
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getPriceWithVAT() {
    return this.price * 1.21;
  }
}
```