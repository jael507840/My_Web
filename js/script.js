// ===== Bimestre 1 =====
// ===== Bimestre 1 =====
function operaciones() {
    r.textContent = (+n1.value) + (+n2.value);
}

function areaCuadrado() {
    r.textContent = n1.value * n1.value;
}

function circunferencia() {
    let radio = n1.value;
    r.textContent = "Área = " + (Math.PI * radio * radio) +
                    "  Perímetro = " + (2 * Math.PI * radio);
}

function parImpar() {
    r.textContent = (n1.value % 2 == 0) ? "Par" : "Impar";
}

// ===== Bimestre 2 =====
function fibonacci() {
    let n = n1.value;
    let a = 0, b = 1, serie = "";

    for (let i = 0; i < n; i++) {
        serie += a + " ";
        [a, b] = [b, a + b];
    }

    r.textContent = serie;
}

function factorial() {
    let n = n1.value;
    let f = 1;

    for (let i = 1; i <= n; i++) {
        f *= i;
    }

    r.textContent = f;
}

function primo() {
    let n = n1.value;
    let contador = 0;

    for (let i = 1; i <= n; i++) {
        if (n % i == 0) contador++;
    }

    r.textContent = (contador == 2) ? "Primo" : "No primo";
}

function tabla() {
    let n = n1.value;
    let texto = "";

    for (let i = 1; i <= 10; i++) {
        texto += n + " x " + i + " = " + (n * i) + "\n";
    }

    r.textContent = texto;
}

// ===== Bimestre 3 =====
function comparar() {
    r.textContent = (t1.value == t2.value) ? "Iguales" : "Diferentes";
}

function reemplazar() {
    r.textContent = t1.value.replace(t2.value, t3.value);
}

function voltear() {
    r.textContent = t1.value.split('').reverse().join('');
}

function contar() {
    r.textContent = t1.value.length;
}

// ===== Bimestre 4 =====
let lista = [];

function agregar() {
    lista.push(n1.value);
    r.textContent = lista;
}

function ordenar() {
    r.textContent = lista.sort();
}

function eliminar() {
    lista.pop();
    r.textContent = lista;
}

function buscar() {
    r.textContent = lista.includes(n1.value) ? "Existe" : "No existe";
}