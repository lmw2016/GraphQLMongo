import express from "express";
import { graphqlHTTP } from "express-graphql";
import schema from "./data/schema";

const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
    res.send('GraphQL is amazing! Ha Ha');
});

const root = {
    hello: () => "Hi, I'm Many!!"
}

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}))

app.listen(PORT, () => { })