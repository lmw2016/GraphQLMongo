class Product {
    constructor(id, {name, description, price, soldout,inventory,stores}){
        this.id= id;
        this.name= name;
        this.description= description;
        this.price= price;
        this.soldout= soldout;
        this.inventory=inventory
        this.stores= stores;
    }
}

const productDatabase = {};

const resolvers = {
    getProduct:({id})=>{
        return new Product(id, productDatabase[id]);
    },

    createProduct: ({input}) => {
            let id = require('crypto').randomBytes(10).toString('hex');
            productDatabase[id] = input;
            return new Product(id, input);
        }
}

// const root = {
//     product: () => {
//         return {
//             "id": 29837137,
//             "name": "Widget",
//             "description": "Beautiful widget to use in the garden",
//             "price": 34.76,
//             "soldout": false,
//             "stores":[
//                 {store: "pasadena"},
//                 {store:"los angels"}

//             ]
//         }},

        
    
// };

export default resolvers;