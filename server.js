const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors()); // Permite que tu React se conecte sin bloqueos
app.use(express.json()); // Desempaqueta los JSON del ESP32

// Ruta de prueba (Health Check)
app.get('/', (req, res) => {
    res.send('API de KYROSYS Core en línea 🟢');
});

// Endpoint receptor (Aquí golpea el ESP32 Core)
app.post('/telemetria', (req, res) => {
    const datosRecibidos = req.body;

    console.log("\n==================================");
    console.log("¡NUEVO PAQUETE DE KYROSYS CORE!");
    console.log("Acción:", datosRecibidos.accion);
    console.log("MAC Origen:", datosRecibidos.mac_origen);
    console.log("Tipo:", datosRecibidos.tipo);
    console.log("Valor:", datosRecibidos.valor);
    console.log("==================================\n");

    // Respondemos con éxito al ESP32
    res.status(200).send({ mensaje: "Telemetría recibida con éxito" });
});

// Puerto dinámico para la nube (Render/VPS) o 3000 local
const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor KYROSYS escuchando en el puerto ${PORT}`);
});