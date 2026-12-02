const { By } = require("selenium-webdriver");
const assert = require("node:assert/strict");

const {
    abrirNavegador,
    iniciarSesion,
    cerrarNavegador
} = require("./config");

describe("HU03 - Consultar productos", function () {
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

    it("CP07 - Camino feliz", async function () {
        await registrarProducto("Teclado", "1500", "10");
        await registrarProducto("Mouse", "800", "5");

        await driver.findElement(By.id("buscar")).sendKeys("Teclado");

        const filas = await driver.findElements(
            By.css("#tablaProductos tr")
        );

        assert.equal(filas.length, 1);

        const texto = await filas[0].getText();

        assert.ok(texto.includes("Teclado"));
        assert.ok(!texto.includes("Mouse"));
    });

    it("CP08 - Prueba negativa", async function () {
        await registrarProducto("Teclado", "1500", "10");

        await driver.findElement(By.id("buscar")).sendKeys("Impresora");

        const mensaje = await driver.findElement(
            By.id("mensajeLista")
        ).getText();

        const filas = await driver.findElements(
            By.css("#tablaProductos tr")
        );

        assert.equal(mensaje, "No se encontraron productos");
        assert.equal(filas.length, 0);
    });

    it("CP09 - Prueba de límites", async function () {
        const nombre = "A".repeat(50);

        await registrarProducto(nombre, "100", "5");

        await driver.findElement(By.id("buscar")).sendKeys(nombre);

        const filas = await driver.findElements(
            By.css("#tablaProductos tr")
        );

        assert.equal(filas.length, 1);

        const celdas = await filas[0].findElements(By.tagName("td"));

        assert.equal(await celdas[1].getText(), nombre);
    });
});