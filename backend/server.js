import app from "./src/app.js"
import conectarDB from "./src/config/database.js"

const PORT = process.env.PORT

const iniciarServidor = async () => {
    try{
        await conectarDB();
        app.listen(PORT, () => {
            console.log(`Servidor ejecutandose en http://loacalhost:${PORT}`);
        });
    }
    catch(error){
        console.error("Error al iniciar servidor:", error.message);
        process.exit(1);
    }
}

iniciarServidor();