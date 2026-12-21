// 1. Récupération des éléments HTML
const categorySelect = document.getElementById("category");
const inputValue = document.getElementById("input-value");
const fromUnitSelect = document.getElementById("from-unit");
const toUnitSelect = document.getElementById("to-unit");
const swapBtn = document.getElementById("swap-btn");
const errorMessage = document.getElementById("error-message");
const resultValue = document.getElementById("result-value");

// 2. Définition des unités et facteurs de conversion (par rapport à une unité de base)
const conversionData = {
  longueur: {
    base: "m",
    units: {
      m: { label: "Mètre (m)", factor: 1 },
      km: { label: "Kilomètre (km)", factor: 1000 },
      cm: { label: "Centimètre (cm)", factor: 0.01 },
      mm: { label: "Millimètre (mm)", factor: 0.001 },
      mi: { label: "Mile (mi)", factor: 1609.34 }
    }
  },
  masse: {
    base: "kg",
    units: {
      kg: { label: "Kilogramme (kg)", factor: 1 },
      g: { label: "Gramme (g)", factor: 0.001 },
      mg: { label: "Milligramme (mg)", factor: 0.000001 },
      t: { label: "Tonne (t)", factor: 1000 },
      lb: { label: "Livre (lb)", factor: 0.453592 }
    }
  },
  temperature: {
    units: {
      C: { label: "Celsius (°C)" },
      F: { label: "Fahrenheit (°F)" },
      K: { label: "Kelvin (K)" }
    }
  },
  devises: {
    // Taux approximatifs par rapport à 1 TND
    base: "TND",
    units: {
      TND: { label: "Dinar tunisien (TND)", factor: 1 },
      EUR: { label: "Euro (EUR)", factor: 3.35 },
      USD: { label: "Dollar américain (USD)", factor: 3.10 },
      GBP: { label: "Livre sterling (GBP)", factor: 3.95 }
    }
  }
};

// 3. Remplir les menus "De" et "Vers" selon la catégorie choisie
function updateUnitOptions() {
  const category = categorySelect.value;
  const units = conversionData[category].units;
  const unitKeys = Object.keys(units);

  fromUnitSelect.innerHTML = "";
  toUnitSelect.innerHTML = "";

  unitKeys.forEach(function (key) {
    const optionFrom = document.createElement("option");
    optionFrom.value = key;
    optionFrom.textContent = units[key].label;
    fromUnitSelect.appendChild(optionFrom);

    const optionTo = document.createElement("option");
    optionTo.value = key;
    optionTo.textContent = units[key].label;
    toUnitSelect.appendChild(optionTo);
  });

  // Par défaut, sélectionner deux unités différentes
  if (unitKeys.length > 1) {
    toUnitSelect.selectedIndex = 1;
  }

  convert();
}

// 4. Conversion spécifique pour la température
function convertTemperature(value, from, to) {
  if (from === to) return value;

  // Étape 1 : convertir en Celsius
  let celsius = value;
  if (from === "F") {
    celsius = (value - 32) * (5 / 9);
  } else if (from === "K") {
    celsius = value - 273.15;
  }

  // Étape 2 : convertir de Celsius vers l'unité d'arrivée
  if (to === "F") {
    return (celsius * 9) / 5 + 32;
  } else if (to === "K") {
    return celsius + 273.15;
  }
  return celsius;
}

// 5. Fonction principale de conversion + gestion des erreurs
function convert() {
  const rawValue = inputValue.value.trim().replace(",", ".");

  // Cas 1 : champ vide
  if (rawValue === "") {
    errorMessage.textContent = "";
    resultValue.textContent = "—";
    return;
  }

  // Cas 2 : valeur non numérique
  const value = Number(rawValue);
  if (isNaN(value)) {
    errorMessage.textContent = "Erreur : veuillez saisir un nombre valide.";
    resultValue.textContent = "—";
    return;
  }

  errorMessage.textContent = "";

  const category = categorySelect.value;
  const fromUnit = fromUnitSelect.value;
  const toUnit = toUnitSelect.value;
  let result;

  if (category === "temperature") {
    result = convertTemperature(value, fromUnit, toUnit);
  } else {
    const units = conversionData[category].units;
    // Convertir vers l'unité de base, puis vers l'unité d'arrivée
    const valueInBase = value * units[fromUnit].factor;
    result = valueInBase / units[toUnit].factor;
  }

  // Arrondir proprement pour un affichage lisible
  const roundedResult = Number(result.toFixed(4));
  resultValue.textContent = roundedResult + " " + toUnit;
}

// 6. Bouton pour inverser les deux unités
swapBtn.addEventListener("click", function () {
  const temp = fromUnitSelect.value;
  fromUnitSelect.value = toUnitSelect.value;
  toUnitSelect.value = temp;
  convert();
});

// 7. Écouteurs d'événements pour un affichage dynamique
categorySelect.addEventListener("change", updateUnitOptions);
inputValue.addEventListener("input", convert);
fromUnitSelect.addEventListener("change", convert);
toUnitSelect.addEventListener("change", convert);

// 8. Initialisation au chargement de la page
updateUnitOptions();