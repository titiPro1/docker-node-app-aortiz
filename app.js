const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('¡Hola desde GitHub! Soy la app de Abraham Ortiz (aortiz)');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});

