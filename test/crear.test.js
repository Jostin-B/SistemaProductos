const { By } = require("selenium-webdriver");
const assert = require("node:assert/strict");

const {
    abrirNavegador,
    iniciarSesion,
    cerrarNavegador
} = require("./config");

describe("HU02 - Registrar productos", function () {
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

    it("CP04 - Camino feliz", async function () {
        await registrarProducto("Teclado", "1500", "10");

        const mensaje = await driver.findElement(
            By.id("mensajeProducto")
        ).getText();

        const tabla = await driver.findElement(
            By.id("tablaProductos")
        ).getText();

        assert.equal(mensaje, "Producto registrado correctamente");
        assert.ok(tabla.includes("Teclado"));
        assert.ok(tabla.includes("1500.00"));
        assert.ok(tabla.includes("10"));
    });

    it("CP05 - Prueba negativa", async function () {
        await registrarProducto("Mouse", "-100", "5");

        const mensaje = await driver.findElement(
            By.id("mensajeProducto")
        ).getText();

        const filas = await driver.findElements(
            By.css("#tablaProductos tr")
        );

        assert.equal(mensaje, "El precio debe estar entre 1 y 100000");
        assert.equal(filas.length, 0);
    });

    it("CP06 - Prueba de límites", async function () {
        await registrarProducto("Cable", "1", "5");

        const mensaje = await driver.findElement(
            By.id("mensajeProducto")
        ).getText();

        const tabla = await driver.findElement(
            By.id("tablaProductos")
        ).getText();

        assert.equal(mensaje, "Producto registrado correctamente");
        assert.ok(tabla.includes("Cable"));
        assert.ok(tabla.includes("1.00"));
    });
});