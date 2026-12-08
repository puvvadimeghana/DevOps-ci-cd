const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('congratulations You have successfully implemented the DevOps END-to-END project');
});

app.listen(3000, () => {
    console.log('Running on port 3000');
});
