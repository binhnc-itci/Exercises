import express from 'express';
const app = express();
 
app.get('/', (req, res) => {
  const time = new Date().toLocaleTimeString();
  res.send('<h1>Paper Lantern</h1><p>It is ' + time + '</p>');
});
 
app.listen(3000);
