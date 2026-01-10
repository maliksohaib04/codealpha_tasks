document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("display");

  let lastAnswer = 0;

  /* =========================
     BASIC INPUT
     ========================= */

  function appendValue(value) {
    if (display.value === "0" || display.value === "Error") {
      display.value = value;
    } else {
      display.value += value;
    }
  }

  function clearDisplay() {
    display.value = "0";
  }

  function deleteLast() {
    if (display.value.length > 1) {
      display.value = display.value.slice(0, -1);
    } else {
      display.value = "0";
    }
  }

  /* =========================
     DEG → RAD
     ========================= */

  function degToRad(deg) {
    return deg * Math.PI / 180;
  }

  /* =========================
     SCIENTIFIC DISPLAY
     ========================= */

  function sin() { appendValue("sin("); }
  function cos() { appendValue("cos("); }
  function tan() { appendValue("tan("); }
  function log() { appendValue("log("); }
  function ln()  { appendValue("ln("); }
  function sqrt(){ appendValue("√("); }
  function pi()  { appendValue("π"); }
  function e()   { appendValue("e"); }
  function percent() { appendValue("%"); }
  function ans() { appendValue(lastAnswer.toString()); }

  /* =========================
     CALCULATION ENGINE
     ========================= */

  function calculate() {
  try {
    let expr = display.value;

    expr = expr
      .replace(/sin\(/g, "Math.sin(degToRad(")
      .replace(/cos\(/g, "Math.cos(degToRad(")
      .replace(/tan\(/g, "Math.tan(degToRad(")
      .replace(/log\(/g, "Math.log10(")
      .replace(/ln\(/g, "Math.log(")
      .replace(/√\(/g, "Math.sqrt(")
      .replace(/π/g, "Math.PI")
      .replace(/\be\b/g, "Math.E")
      .replace(/%/g, "/100");

    // Auto-close brackets
    const open = (expr.match(/\(/g) || []).length;
    const close = (expr.match(/\)/g) || []).length;
    expr += ")".repeat(Math.max(0, open - close));

    let result = Function('"use strict"; return (' + expr + ')')();

    // 🔥 FIX FLOATING-POINT ERRORS
    if (Number.isFinite(result)) {
      result = parseFloat(result.toFixed(10));
    }

    display.value = result;
    lastAnswer = result;
  } catch (err) {
    console.error(err);
    display.value = "Error";
  }
}


  /* =========================
     KEYBOARD SUPPORT
     ========================= */

  document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  if (!isNaN(key)) appendValue(key);
  else if (["+", "-", "*", "/"].includes(key)) appendValue(key);
  else if (key === ".") appendValue(".");
  else if (key === "(" || key === ")") appendValue(key);
  else if (key === "%") appendValue("%");

  // 🔬 SCIENTIFIC SHORTCUTS
  else if (key === "s") sin();
  else if (key === "c") cos();
  else if (key === "t") tan();
  else if (key === "l") log();
  else if (key === "n") ln();
  else if (key === "r") sqrt();
  else if (key === "p") pi();
  else if (key === "a") ans();

  else if (key === "enter") {
    event.preventDefault();
    calculate();
  }
  else if (key === "backspace") {
    deleteLast();
  }
  else if (key === "escape") {
    clearDisplay();
  }
});


  /* =========================
     GLOBAL EXPORTS
     ========================= */

  window.appendValue = appendValue;
  window.clearDisplay = clearDisplay;
  window.deleteLast = deleteLast;
  window.calculate = calculate;

  window.sin = sin;
  window.cos = cos;
  window.tan = tan;
  window.log = log;
  window.ln = ln;
  window.sqrt = sqrt;
  window.pi = pi;
  window.e = e;
  window.percent = percent;
  window.ans = ans;
  window.degToRad = degToRad;
});
