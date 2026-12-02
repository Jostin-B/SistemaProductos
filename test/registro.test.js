const { By, until } = require("selenium-webdriver");
const assert = require("node:assert/strict");

const {
    abrirNavegador,
    cerrarNavegador
} = require("./config");

describe("HU06 - Registrar usuario", function () {
    this.timeout(60000);

    let driver;

    beforeEach(async function () {
        driver = await abrirNavegador("registro.html");
    });

    afterEach(async function () {
        const nombre = this.currentTest.title.split(" ")[0];

        try {
            await cerrarNavegador(driver, nombre);
        } finally {
            driver = null;
        }
    });

    async function registrarUsuario(usuario, contrasena, confirmar) {
        await driver.findElement(
            By.id("nuevoUsuario")
        ).sendKeys(usuario);

        await driver.findElement(
            By.id("nuevaContrasena")
        ).sendKeys(contrasena);

        await driver.findElement(
            By.id("confirmarContrasena")
        ).sendKeys(confirmar);

        await driver.findElement(By.id("btnRegistro")).click();
    }

    it("CP16 - Camino feliz", async function () {
        await registrarUsuario("usuarioPrueba", "12345", "12345");

        await driver.wait(
            until.urlContains("index.html"),
            5000
        );

        const mensaje = await driver.findElement(
            By.id("mensaje")
        ).getText();

        assert.equal(mensaje, "Cuenta creada correctamente");

        await driver.findElement(
            By.id("usuario")
        ).sendKeys("usuarioPrueba");

        await driver.findElement(
            By.id("contrasena")
        ).sendKeys("12345");

        await driver.findElement(By.id("btnLogin")).click();

        await driver.wait(
            until.urlContains("productos.html"),
            5000
        );

        assert.ok(
            (await driver.getCurrentUrl()).includes("productos.html")
        );

        assert.ok(
            await driver.findElement(By.id("productoForm")).isDisplayed()
        );
    });

    it("CP17 - Prueba negativa", async function () {
        await registrarUsuario("admin", "12345", "12345");

        const mensaje = await driver.findElement(
            By.id("mensajeRegistro")
        ).getText();

        assert.equal(mensaje, "El usuario ya existe");

        assert.ok(
            (await driver.getCurrentUrl()).includes("registro.html")
        );

        const usuarios = await driver.executeScript(
            "return JSON.parse(localStorage.getItem('usuarios') || '[]');"
        );

        assert.equal(usuarios.length, 0);
    });

    it("CP18 - Prueba de límites", async function () {
        await registrarUsuario("usuarioLimite", "5678", "5678");

        await driver.wait(
            until.urlContains("index.html"),
            5000
        );

        const mensaje = await driver.findElement(
            By.id("mensaje")
        ).getText();

        assert.equal(mensaje, "Cuenta creada correctamente");

        const usuarios = await driver.executeScript(
            "return JSON.parse(localStorage.getItem('usuarios') || '[]');"
        );

        assert.ok(
            usuarios.some(u => u.usuario === "usuarioLimite")
        );
    });
});