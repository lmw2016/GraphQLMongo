import express from "express";
import { graphqlHTTP } from "express-graphql";
import schema from "./data/schema";

const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
    res.send('GraphQL is amazing! Ha Ha');
});

const root = {
    product: () => {
        return {
            "id": 29837137,
            "name": "Widget",
            "description": "Beautiful widget to use in the garden",
            "price": 34.76,
            "soldout": false,
            "stores":[
                {store: "pasadena"},
                {store:"los angels"}

            ]
        }
    }
}

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}))

app.listen(PORT, () => { })