import { Widgets } from "./dbConnectors";

// class Product {
//     constructor(id, {name, description, price, soldout,inventory,stores}){
//         this.id= id;
//         this.name= name;
//         this.description= description;
//         this.price= price;
//         this.soldout= soldout;
//         this.inventory=inventory
//         this.stores= stores;
//     }
// }

// const productDatabase = {};

const resolvers = {
    getProduct: async ({ id }) => {
        try {
            const product = await Widgets.findById(id);
            return product;
        } catch (error) {
            throw new Error(error);
        }
    },

    getAllProducts: async ({ }) => {
        try {
            return await Widgets.find({});
        } catch (error) {
            throw new Error(error);
        }
    },

    createProduct: async ({ input }) => {
        const newWidget = new Widgets({
            name: input.name,
            description: input.description,
            price: input.price,
            soldout: input.soldout,
            inventory: input.inventory,
            stores: input.stores,
        });

        newWidget.id = newWidget._id;

        try {
            await newWidget.save();
            return newWidget;
        } catch (error) {
            throw new Error(error);
        }

    },

    updateProduct: async ({ input }) => {
        try {
            const updateProduct = await Widgets.findByIdAndUpdate({ _id: input.id }, input, { new: true });
            return updateProduct;
        }
        catch (error) {
            throw new Error(error);
        }
    },

    deleteProduct: async ({ id }) => {
        try {
            await Widgets.deleteOne({ _id: id });
            return "Successfully deleted widget";
        }
        catch (error) {
            throw new Error(error);
        }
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