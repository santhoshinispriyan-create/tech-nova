import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Array "mo:core/Array";

module {
  // Types
  type OldCategory = {
    #Smartphone;
    #Laptop;
    #Smartwatch;
    #Accessory;
  };

  type OldProduct = {
    id : Nat;
    name : Text;
    category : OldCategory;
    description : Text;
    price : Float;
    imageUrl : ?Text;
    featured : Bool;
    specs : [(Text, Text)];
    features : [Text];
  };

  type Review = {
    reviewerName : Text;
    rating : Nat;
    comment : Text;
    timestamp : Text;
  };

  type ProductWithReviews = {
    product : NewProduct;
    reviews : [Review];
  };

  type OldActor = {
    productStore : Map.Map<Nat, OldProduct>;
    subscribers : Set.Set<Text>;
    nextProductId : Nat;
  };

  type NewProduct = {
    id : Nat;
    name : Text;
    brand : Text;
    category : OldCategory;
    description : Text;
    price : Float;
    imageUrl : ?Text;
    featured : Bool;
    specs : [(Text, Text)];
    features : [Text];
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

  type OrderItem = {
    productId : Nat;
    quantity : Nat;
    price : Float;
  };

  type NewActor = {
    productStore : Map.Map<Nat, ProductWithReviews>;
    subscribers : Set.Set<Text>;
    nextProductId : Nat;
    orders : List.List<Order>;
    nextOrderId : Nat;
  };

  public func run(old : OldActor) : NewActor {
    let newProductStore = old.productStore.map<Nat, OldProduct, ProductWithReviews>(
      func(_id, oldProduct) {
        let newProduct = {
          oldProduct with brand = "";
        };
        {
          product = newProduct;
          reviews = [];
        };
      }
    );

    {
      productStore = newProductStore;
      subscribers = old.subscribers;
      nextProductId = old.nextProductId;
      orders = List.empty<Order>();
      nextOrderId = 1;
    };
  };
};
