import express from 'express';

const app = express();

app.get('/products', (req,res) => {
    res.json({products: 'This is the GET product path'});
});

app.post('/products', (req,res) => {
    res.send('This is the POST product path,  a product has been added');
}
);

app.patch('/products', (req,res) => {
    res.send('This is the PATCH product path, a product has been updated');
}
);

app.delete('/products', (req,res) => {
    res.send('This is the DELETE product path, a product has been deleted');
}
);  

app.get('/users', (req, res) => {
    res.json({users:'This is the GET users path'});
});

app.post('/users', (req, res) => {
    res.send('This is the POST users path, a user has been added');
});

app.patch('/users', (req, res) => {
    res.send('This is the PATCH users path , a user has been updated');
});
app.delete('/users', (req, res) => {
    res.send('This is the DELETE users path , a user has been deleted');
}   );          

app.listen(5000, () => {
    console.log('http://localhost:5000' );
})