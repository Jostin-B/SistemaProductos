const { Builder, By, until } = require("selenium-webdriver");
const fs = require("node:fs");
const path = require("node:path");

const URL = "http://127.0.0.1:5500/web/";

async function abrirNavegador(pagina = "index.html") {
    const driver = await new Builder()
        .forBrowser("chrome")
        .build();

    try {
        await driver.manage().window().maximize();
        await driver.get(URL + pagina);
        return driver;
    } catch (error) {
        await driver.quit();
        throw error;
    }
}

async function iniciarSesion(driver) {
    await driver.findElement(By.id("usuario")).sendKeys("admin");
    await driver.findElement(By.id("contrasena")).sendKeys("1234");
    await driver.findElement(By.id("btnLogin")).click();

    await driver.wait(until.urlContains("productos.html"), 5000);
    await driver.wait(until.elementLocated(By.id("productoForm")), 5000);
}

async function guardarCaptura(driver, nombre) {
    const carpeta = path.join(__dirname, "..", "capturas");

    fs.mkdirSync(carpeta, { recursive: true });

    const captura = await driver.takeScreenshot();

    fs.writeFileSync(
        path.join(carpeta, nombre + ".png"),
        captura,
        "base64"
    );
}

async function cerrarNavegador(driver, nombre) {
    if (!driver) return;

    try {
        await guardarCaptura(driver, nombre);
    } finally {
        await driver.quit();
    }
}

module.exports = {
    abrirNavegador,
    iniciarSesion,
    guardarCaptura,
    cerrarNavegador
};