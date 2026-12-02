const { By } = require("selenium-webdriver");
const assert = require("node:assert/strict");

const {
    abrirNavegador,
    iniciarSesion,
    cerrarNavegador
} = require("./config");

describe("HU04 - Editar productos", function () {
    this.timeout(60000);

    let driver;

    beforeEach(async function () {
        driver = await abrirNavegador();
        await iniciarSesion(driver);

        await driver.findElement(By.id("nombre")).sendKeys("Teclado");
        await driver.findElement(By.id("precio")).sendKeys("1500");
        await driver.findElement(By.id("cantidad")).sendKeys("10");
        await driver.findElement(By.id("btnGuardar")).click();

        await driver.findElement(
            By.css("#tablaProductos .amarillo")
        ).click();
    });

    afterEach(async function () {
        const nombre = this.currentTest.title.split(" ")[0];

        try {
            await cerrarNavegador(driver, nombre);
        } finally {
            driver = null;
        }
    });

    it("CP10 - Camino feliz", async function () {
        const precio = await driver.findElement(By.id("precio"));

        await precio.clear();
        await precio.sendKeys("2000");

        await driver.findElement(By.id("btnGuardar")).click();

        const mensaje = await driver.findElement(
            By.id("mensajeProducto")
        ).getText();

        const celdas = await driver.findElements(
            By.css("#tablaProductos tr td")
        );

        assert.equal(mensaje, "Producto actualizado correctamente");
        assert.equal(await celdas[0].getText(), "1");
        assert.equal(await celdas[1].getText(), "Teclado");
        assert.equal(await celdas[2].getText(), "2000.00");
    });

    it("CP11 - Prueba negativa", async function () {
        const nombre = await driver.findElement(By.id("nombre"));

        await nombre.clear();

        await driver.findElement(By.id("btnGuardar")).click();

        const mensaje = await driver.findElement(
            By.id("mensajeProducto")
        ).getText();

        const celdas = await driver.findElements(
            By.css("#tablaProductos tr td")
        );

        assert.equal(mensaje, "Complete todos los campos");
        assert.equal(await celdas[1].getText(), "Teclado");
        assert.equal(await celdas[2].getText(), "1500.00");
        assert.equal(await celdas[3].getText(), "10");
    });

    it("CP12 - Prueba de límites", async function () {
        const cantidad = await driver.findElement(By.id("cantidad"));

        await cantidad.clear();
        await cantidad.sendKeys("1000");

        await driver.findElement(By.id("btnGuardar")).click();

        const mensaje = await driver.findElement(
            By.id("mensajeProducto")
        ).getText();

        const celdas = await driver.findElements(
            By.css("#tablaProductos tr td")
        );

        assert.equal(mensaje, "Producto actualizado correctamente");
        assert.equal(await celdas[3].getText(), "1000");
    });
});