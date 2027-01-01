"use strict";

const coordinateForm = document.querySelector("#coordinate-converter");
const coordinateResult = coordinateForm.querySelector(".coordinate-result");
const coordinateGroups = [...coordinateForm.querySelectorAll("[data-coordinate-format]")];
const coordinateFields = coordinateForm.elements;
const coordinatePrompt = "Selecciona un formato e ingresa las coordenadas.";

function resetCoordinateResult() {
  coordinateResult.textContent = coordinatePrompt;
  delete coordinateResult.dataset.state;
}

function showCoordinateError(message) {
  coordinateResult.textContent = message;
  coordinateResult.dataset.state = "error";
}

function dmsToDecimal(degrees, minutes, seconds, hemisphere, maximum) {
  if (degrees === maximum && (minutes !== 0 || seconds !== 0)) return null;
  const value = degrees + minutes / 60 + seconds / 3600;
  return hemisphere === "S" || hemisphere === "W" ? -value : value;
}

function decimalToDms(value, positive, negative) {
  const units = Math.round(Math.abs(value) * 3600 * 10000);
  const degrees = Math.floor(units / 36000000);
  const minutes = Math.floor(units % 36000000 / 600000);
  const seconds = (units % 600000 / 10000).toFixed(4);
  const hemisphere = value < 0 || Object.is(value, -0) ? negative : positive;
  return `${degrees}° ${minutes}′ ${seconds}″ ${hemisphere}`;
}

function standardUtmZone(latitude, longitude) {
  if (latitude >= 56 && latitude < 64 && longitude >= 3 && longitude < 12) return 32;
  if (latitude >= 72 && latitude < 84 && longitude >= 0 && longitude < 42) {
    if (longitude < 9) return 31;
    if (longitude < 21) return 33;
    if (longitude < 33) return 35;
    return 37;
  }
  return Math.min(60, Math.floor((longitude + 180) / 6) + 1);
}

function utmProjection(zone, hemisphere) {
  return `+proj=utm +zone=${zone} ${hemisphere === "S" ? "+south " : ""}+datum=WGS84 +units=m +no_defs`;
}

function updateCoordinateFormat() {
  coordinateGroups.forEach((group) => {
    const active = group.dataset.coordinateFormat === coordinateFields.format.value;
    group.hidden = !active;
    group.disabled = !active;
  });
  resetCoordinateResult();
}

coordinateFields.format.addEventListener("change", updateCoordinateFormat);
coordinateForm.addEventListener("input", resetCoordinateResult);
coordinateForm.addEventListener("change", resetCoordinateResult);
coordinateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!coordinateForm.reportValidity()) return;
  if (typeof proj4 !== "function") {
    showCoordinateError("No se pudo cargar el conversor UTM. Recarga la página e inténtalo de nuevo.");
    return;
  }

  const format = coordinateFields.format.value;
  let latitude;
  let longitude;
  let zone;
  let hemisphere;
  let utm;

  if (format === "decimal") {
    latitude = Number(coordinateFields.latitude.value);
    longitude = Number(coordinateFields.longitude.value);
  } else if (format === "dms") {
    if (Number(coordinateFields.latSeconds.value) >= 60 || Number(coordinateFields.lonSeconds.value) >= 60) {
      showCoordinateError("Los segundos deben ser menores que 60.");
      return;
    }
    latitude = dmsToDecimal(Number(coordinateFields.latDegrees.value), Number(coordinateFields.latMinutes.value), Number(coordinateFields.latSeconds.value), coordinateFields.latHemisphere.value, 90);
    longitude = dmsToDecimal(Number(coordinateFields.lonDegrees.value), Number(coordinateFields.lonMinutes.value), Number(coordinateFields.lonSeconds.value), coordinateFields.lonHemisphere.value, 180);
    if (latitude === null || longitude === null) {
      showCoordinateError("En 90° de latitud o 180° de longitud, los minutos y segundos deben ser cero.");
      return;
    }
  } else {
    zone = Number(coordinateFields.zone.value);
    hemisphere = coordinateFields.utmHemisphere.value;
    utm = [Number(coordinateFields.easting.value), Number(coordinateFields.northing.value)];
    [longitude, latitude] = proj4(utmProjection(zone, hemisphere), "WGS84", utm);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -80.00000001 || latitude > 84.00000001 || (hemisphere === "N" && latitude < -0.00000001) || (hemisphere === "S" && latitude > 0.00000001)) {
      showCoordinateError("Las coordenadas no corresponden a la zona y hemisferio UTM indicados.");
      return;
    }
  }

  let utmText = "UTM: no disponible fuera de 80° S a 84° N.";
  if ((latitude >= -80 && latitude <= 84) || utm) {
    if (!utm) {
      zone = standardUtmZone(latitude, longitude);
      hemisphere = latitude < 0 || Object.is(latitude, -0) ? "S" : "N";
      utm = proj4("WGS84", utmProjection(zone, hemisphere), [longitude, latitude]);
    }
    if (!utm.every(Number.isFinite)) {
      showCoordinateError("No fue posible convertir las coordenadas UTM. Revisa los datos ingresados.");
      return;
    }
    utmText = `UTM: zona ${zone} ${hemisphere} · Este ${utm[0].toFixed(2)} m · Norte ${utm[1].toFixed(2)} m`;
  }

  coordinateResult.textContent = `Grados decimales: ${latitude.toFixed(7)}°, ${longitude.toFixed(7)}°\nGrados, minutos y segundos: ${decimalToDms(latitude, "N", "S")}, ${decimalToDms(longitude, "E", "W")}\n${utmText}`;
  delete coordinateResult.dataset.state;
});

updateCoordinateFormat();
