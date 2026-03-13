import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Set "mo:core/Set";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Types
  type Product = {
    id : Nat;
    name : Text;
    brand : Text;
    category : Category;
    description : Text;
    price : Float;
    imageUrl : ?Text;
    featured : Bool;
    specs : [(Text, Text)];
    features : [Text];
  };

  type Category = {
    #Smartphone;
    #Laptop;
    #Smartwatch;
    #Accessory;
  };

  type Review = {
    reviewerName : Text;
    rating : Nat;
    comment : Text;
    timestamp : Text;
  };

  type OrderItem = {
    productId : Nat;
    quantity : Nat;
    price : Float;
  };

  type Order = {
    id : Nat;
    customerName : Text;
    email : Text;
    address : Text;
    paymentMethod : Text;
    items : [OrderItem];
    totalAmount : Float;
    timestamp : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.id, product2.id);
    };
  };

  type ProductWithReviews = {
    product : Product;
    reviews : [Review];
  };

  let productStore = Map.empty<Nat, ProductWithReviews>();
  let subscribers = Set.empty<Text>();
  let orders = List.empty<Order>();

  var nextProductId = 1;
  var nextOrderId = 1;

  // Product functions
  public shared ({ caller }) func addProduct(product : Product) : async () {
    let productWithId = {
      product with id = nextProductId;
    };
    let productWithReviews : ProductWithReviews = {
      product = productWithId;
      reviews = [];
    };
    productStore.add(nextProductId, productWithReviews);
    nextProductId += 1;
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    productStore.values().toArray().map(
      func(pwr) { pwr.product }
    ).sort();
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    productStore.values().toArray().map(
      func(pwr) { pwr.product }
    ).filter(
      func(p) { p.category == category }
    ).sort();
  };

  public query ({ caller }) func getFeaturedProducts() : async [Product] {
    productStore.values().toArray().map(
      func(pwr) { pwr.product }
    ).filter(
      func(p) { p.featured }
    ).sort();
  };

  public query ({ caller }) func getProductById(id : Nat) : async Product {
    switch (productStore.get(id)) {
      case (?product) { product.product };
      case (null) { Runtime.trap("Product not found") };
    };
  };

  // Newsletter
  public shared ({ caller }) func subscribeNewsletter(email : Text) : async () {
    if (subscribers.contains(email)) {
      Runtime.trap("Already subscribed");
    };
    subscribers.add(email);
  };

  public query ({ caller }) func getSubscribers() : async [Text] {
    subscribers.values().toArray();
  };

  public shared ({ caller }) func seedProducts() : async () {
    if (nextProductId > 1) {
      Runtime.trap("Products already seeded");
    };

    let sampleProducts : [Product] = [
      // Smartphones
      {
        id = 0;
        name = "iPhone 13 Pro";
        brand = "Apple";
        category = #Smartphone;
        description = "Apple's latest flagship smartphone with A15 Bionic chip and ProMotion display.";
        price = 1299.99;
        imageUrl = null;
        featured = true;
        specs = [
          ("Display", "6.1 inch OLED"),
          ("Processor", "A15 Bionic"),
          ("RAM", "6GB"),
        ];
        features = ["5G Support", "Pro Camera System", "MagSafe Charging"];
      },
      {
        id = 0;
        name = "Galaxy S21 Ultra";
        brand = "Samsung";
        category = #Smartphone;
        description = "Samsung's premium smartphone with 108MP camera and 120Hz display.";
        price = 1199.99;
        imageUrl = null;
        featured = true;
        specs = [
          ("Display", "6.8 inch AMOLED"),
          ("Processor", "Snapdragon 888"),
          ("RAM", "12GB"),
        ];
        features = ["8K Video", "S Pen Support", "Water Resistant"];
      },
      {
        id = 0;
        name = "Mi 11 Ultra";
        brand = "Xiaomi";
        category = #Smartphone;
        description = "Flagship phone with powerful Snapdragon processor and flagship camera system.";
        price = 799.99;
        imageUrl = null;
        featured = false;
        specs = [
          ("Display", "6.81 inch AMOLED"),
          ("Processor", "Snapdragon 888"),
          ("RAM", "12GB"),
        ];
        features = ["120Hz Display", "Long Battery Life"];
      },

      // Laptops
      {
        id = 0;
        name = "MacBook Air M1";
        brand = "Apple";
        category = #Laptop;
        description = "Lightweight laptop with Apple's custom M1 chip for superior performance.";
        price = 999.99;
        imageUrl = null;
        featured = true;
        specs = [
          ("Display", "13.3 inch Retina"),
          ("Processor", "Apple M1"),
          ("RAM", "8GB"),
        ];
        features = ["Long Battery Life", "Touchpad", "Ultra Slim Design"];
      },
      {
        id = 0;
        name = "XPS 13";
        brand = "Dell";
        category = #Laptop;
        description = "Powerful and portable Windows laptop with InfinityEdge display.";
        price = 1199.99;
        imageUrl = null;
        featured = false;
        specs = [
          ("Display", "13.4 inch FHD+"),
          ("Processor", "Intel i7"),
          ("RAM", "16GB"),
        ];
        features = ["Thunderbolt 4", "Backlit Keyboard"];
      },
      {
        id = 0;
        name = "Yoga Slim 7";
        brand = "Lenovo";
        category = #Laptop;
        description = "Versatile two-in-one laptop with touchscreen display and Windows 11.";
        price = 899.99;
        imageUrl = null;
        featured = false;
        specs = [
          ("Display", "14 inch Touchscreen"),
          ("Processor", "Intel i5"),
          ("RAM", "8GB"),
        ];
        features = ["360° Hinge", "Fingerprint Scanner"];
      },

      // Smartwatches
      {
        id = 0;
        name = "Apple Watch Series 7";
        brand = "Apple";
        category = #Smartwatch;
        description = "Premium smartwatch with expansive display and advanced health features.";
        price = 399.99;
        imageUrl = null;
        featured = true;
        specs = [
          ("Display", "Always-On Retina"),
          ("Battery Life", "18 hours"),
        ];
        features = ["ECG Monitoring", "Water Resistant"];
      },
      {
        id = 0;
        name = "Galaxy Watch 4";
        brand = "Samsung";
        category = #Smartwatch;
        description = "Sleek and powerful smartwatch for fitness and productivity.";
        price = 299.99;
        imageUrl = null;
        featured = false;
        specs = [
          ("Display", "Super AMOLED"),
          ("Battery Life", "40 hours"),
        ];
        features = ["Sleep Tracking", "Voice Assistant"];
      },
      {
        id = 0;
        name = "Mi Watch Lite";
        brand = "Xiaomi";
        category = #Smartwatch;
        description = "Affordable and stylish smartwatch for active lifestyles.";
        price = 99.99;
        imageUrl = null;
        featured = false;
        specs = [
          ("Battery Life", "9 days"),
        ];
        features = ["GPS Tracking", "Custom Watch Faces"];
      },

      // Accessories
      {
        id = 0;
        name = "AirPods Pro";
        brand = "Apple";
        category = #Accessory;
        description = "Premium wireless earbuds with immersive sound and noise cancellation.";
        price = 249.99;
        imageUrl = null;
        featured = true;
        specs = [
          ("Battery Life", "24 hours"),
          ("Connectivity", "Bluetooth 5.2"),
        ];
        features = ["Active Noise Cancellation", "Touch Controls"];
      },
      {
        id = 0;
        name = "OnePlus Buds Z";
        brand = "OnePlus";
        category = #Accessory;
        description = "Wireless earbuds with powerful bass and long battery life.";
        price = 99.99;
        imageUrl = null;
        featured = false;
        specs = [
          ("Battery Life", "20 hours"),
          ("Water Resistance", "IP55"),
        ];
        features = ["Quick Pairing", "Fast Charging"];
      },
      {
        id = 0;
        name = "Sony WH-1000XM4";
        brand = "Sony";
        category = #Accessory;
        description = "Over-ear headphones with industry-leading noise cancellation.";
        price = 399.99;
        imageUrl = null;
        featured = false;
        specs = [
          ("Battery Life", "30 hours"),
        ];
        features = ["Touch Controls", "Voice Assistant Support"];
      },
    ];

    for (product in sampleProducts.values()) {
      let productWithId = {
        product with id = nextProductId;
      };
      let productWithReviews : ProductWithReviews = {
        product = productWithId;
        reviews = [];
      };
      productStore.add(nextProductId, productWithReviews);
      nextProductId += 1;
    };
  };

  // Review functions
  public shared ({ caller }) func addReview(productId : Nat, reviewerName : Text, rating : Nat, comment : Text, timestamp : Text) : async () {
    if (rating < 1 or rating > 5) {
      Runtime.trap("Invalid rating. Must be between 1 and 5");
    };

    switch (productStore.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?productWithReviews) {
        let review : Review = {
          reviewerName;
          rating;
          comment;
          timestamp;
        };

        let newReviews = productWithReviews.reviews.concat([review]);
        let updatedProductWithReviews = {
          productWithReviews with reviews = newReviews;
        };

        productStore.add(productId, updatedProductWithReviews);
      };
    };
  };

  public query ({ caller }) func getReviewsByProduct(productId : Nat) : async [Review] {
    switch (productStore.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?productWithReviews) { productWithReviews.reviews };
    };
  };

  // Order functions
  public shared ({ caller }) func placeOrder(customerName : Text, email : Text, address : Text, paymentMethod : Text, items : [OrderItem], totalAmount : Float, timestamp : Text) : async Nat {
    let order : Order = {
      id = nextOrderId;
      customerName;
      email;
      address;
      paymentMethod;
      items;
      totalAmount;
      timestamp;
    };

    orders.add(order);
    nextOrderId += 1;
    order.id;
  };

  public query ({ caller }) func getOrders() : async [Order] {
    orders.toArray();
  };
};
