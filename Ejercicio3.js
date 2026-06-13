function consultarClima(ciudad) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!ciudad) {
        reject("Ciudad no válida");
      } else {
        resolve({
          ciudad: ciudad,
          temperatura: "24°C",
          condicion: "Soleado",
        });
      }
    }, 1500);
  });
}

async function mostrarClima(ciudad) {
  try {
    const clima = await consultarClima(ciudad);

    console.log("🌤️ CLIMA EN:", clima.ciudad);
    console.log("🌡️ Temperatura:", clima.temperatura);
    console.log("☀️ Condición:", clima.condicion);
  } catch (error) {
    console.log("❌ ERROR:", error);
  }
}


mostrarClima("Quito");