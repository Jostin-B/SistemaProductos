const { By, until } = require("selenium-webdriver");
const assert = require("node:assert/strict");

const {
    abrirNavegador,
    iniciarSesion,
    cerrarNavegador
} = require("./config");

describe("HU05 - Eliminar productos", function () {
    this.timeout(60000);

    let driver;

    beforeEach(async function () {
        driver = await abrirNavegador();
        await iniciarSesion(driver);
    });

    afterEach(async function () {
        const nombre = this.currentTest.title.split(" ")[0];

        try {
            await cerrarNavegador(driver, nombre);
        } finally {
            driver = null;
        }
    });

    async function registrarProducto(nombre, precio, cantidad) {
        await driver.findElement(By.id("nombre")).sendKeys(nombre);
        await driver.findElement(By.id("precio")).sendKeys(precio);
        await driver.findElement(By.id("cantidad")).sendKeys(cantidad);
        await driver.findElement(By.id("btnGuardar")).click();
    }

    async function eliminarProducto(confirmar) {
        await driver.findElement(
            By.css("#tablaProductos .rojo")
        ).click();

        const alerta = await driver.wait(
            until.alertIsPresent(),
            5000
        );

        if (confirmar) {
            await alerta.accept();
        } else {
            await alerta.dismiss();
        }
    }

    it("CP13 - Camino feliz", async function () {
        await registrarProducto("Teclado", "1500", "10");
        await registrarProducto("Mouse", "800", "5");

        await eliminarProducto(true);

        const mensaje = await driver.findElement(
            By.id("mensajeProducto")
        ).getText();

        const filas = await driver.findElements(
            By.css("#tablaProductos tr")
        );

        assert.equal(mensaje, "Producto eliminado correctamente");
        assert.equal(filas.length, 1);

        const texto = await filas[0].getText();

        assert.ok(texto.includes("Mouse"));
        assert.ok(!texto.includes("Teclado"));
    });

    it("CP14 - Prueba negativa", async function () {
        await registrarProducto("Teclado", "1500", "10");

        await eliminarProducto(false);

        const filas = await driver.findElements(
            By.css("#tablaProductos tr")
        );

        assert.equal(filas.length, 1);

        const celdas = await filas[0].findElements(By.css("td"));

        assert.equal(await celdas[0].getText(), "1");
        assert.equal(await celdas[1].getText(), "Teclado");
        assert.equal(await celdas[2].getText(), "1500.00");
        assert.equal(await celdas[3].getText(), "10");
    });

    it("CP15 - Prueba de límites", async function () {
        await registrarProducto("Teclado", "1500", "10");

        await eliminarProducto(true);

        const filas = await driver.findElements(
            By.css("#tablaProductos tr")
        );

        const mensaje = await driver.findElement(
            By.id("mensajeLista")
        ).getText();

        assert.equal(filas.length, 0);
        assert.equal(mensaje, "No se encontraron productos");
    });
});