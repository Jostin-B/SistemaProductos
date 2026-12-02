const { By, until } = require("selenium-webdriver");
const assert = require("node:assert/strict");

const {
    abrirNavegador,
    iniciarSesion,
    cerrarNavegador
} = require("./config");

describe("HU01 - Iniciar sesión", function () {
    this.timeout(60000);

    let driver;

    beforeEach(async function () {
        driver = await abrirNavegador();
    });

    afterEach(async function () {
        const nombre = this.currentTest.title.split(" ")[0];

        try {
            await cerrarNavegador(driver, nombre);
        } finally {
            driver = null;
        }
    });

    it("CP01 - Camino feliz", async function () {
        await iniciarSesion(driver);

        const url = await driver.getCurrentUrl();

        assert.ok(url.includes("productos.html"));

        const formulario = await driver.findElement(
            By.id("productoForm")
        );

        assert.ok(await formulario.isDisplayed());
    });

    it("CP02 - Prueba negativa", async function () {
        await driver.findElement(By.id("usuario")).sendKeys("admin");
        await driver.findElement(By.id("contrasena")).sendKeys("9999");
        await driver.findElement(By.id("btnLogin")).click();

        const mensaje = await driver.findElement(By.id("mensaje"));

        await driver.wait(
            until.elementTextIs(
                mensaje,
                "Usuario o contraseña incorrectos"
            ),
            5000
        );

        assert.equal(
            await mensaje.getText(),
            "Usuario o contraseña incorrectos"
        );

        assert.ok(
            (await driver.getCurrentUrl()).includes("index.html")
        );
    });

    it("CP03 - Prueba de límites", async function () {
        const usuario = await driver.findElement(By.id("usuario"));

        await usuario.sendKeys("a".repeat(31));

        const valor = await usuario.getAttribute("value");

        assert.equal(valor.length, 30);
    });
});