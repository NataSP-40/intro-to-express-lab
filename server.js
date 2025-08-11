const express = require('express'); // import express
const app = express(); // create an express app
app.listen(3000, () =>{ // define port 3000 that server will listen
    console.log("Listening on port 3000");
});

// Ex. 1
app.get('/greet/:username', (req, res) => { // set up the route 
    // res.send(`<h1>Hello there, ${req.params.username}!</h1>`)
    res.send(`What a delight it is to see you once more, ${req.params.username}!`)
});

// Ex. 2
app.get('/roll/:number', (req, res) => {
    const number = parseInt(req.params.number) // grab the number from URL and turn into a real number
    if (number !== number) { // if number is not number
        return res.send('You must specify a number.')
    }
    res.send(`You rolled a ${req.params.number}`) // if it is a number
});

// Ex. 3
app.get('/collectibles/:index', (req, res) => {
    const collectibles = [
     { name: 'shiny ball', price: 5.95 },
     { name: 'autographed picture of a dog', price: 10 },
     { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
  const index = req.params.index; // grab the index from URL
  if (index >= collectibles.length) { // check if index not valid
    return res.send('This item is not yet in stock. Check back soon!')
  }
  const item = collectibles[index]; // if index is valid = get the item at that index
  res.send(`So, you want the ${item.name}? For ${item.price} it can be yours!`)
});


// Ex. 4

const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];

app.get('/shoes', (req, res) => {
    
    let shoesList = shoes; // variable that holds the full list of shoes 

    const minPrice = req.query.minPrice; // grab the query parameters from URL
    const maxPrice = req.query.maxPrice;
    const type = req.query.type;

    console.log("MinPrice = ", minPrice);
    console.log("MaxPrice = ", maxPrice);
    console.log("Type = ", type);

    if (minPrice !== undefined) { // if a minimum price is specified 
        shoesList = shoesList.filter(shoe => shoe.price >= parseFloat(minPrice)); // will show only the shoes that are above the min price
        console.log(shoesList);

        const replyObject = { // this will be the reply object that will be sent back to the client
        message: `Here is the list of shoes above price ${minPrice}:`, 
        shoesList,
        };
    res.send(replyObject);

    }  else if (maxPrice !== undefined) { // if a maximum price is specified
        shoesList = shoesList.filter(shoe => shoe.price <= parseFloat(maxPrice)); // will show only the shoes that are below the max price
        console.log(shoesList);

        const replyObject = { // reply object sent to client
        message: `Here is the list of shoes below price ${maxPrice}:`, 
        shoesList,
        };
    res.send(replyObject);

    } else if (type !== undefined) { // if a type is specified
        shoesList = shoesList.filter(shoe => shoe.type === type) // will show only the shoes that match the type
        console.log(shoesList);

        const replyObject = { // reply object sent to client
        message: `Here is the list of shoe types ${type}:`, 
        shoesList,
        };
    res.send(replyObject);
    }
    else {
        res.send(shoesList); // if no query parameters, send the full list of shoes to client
    }
});





