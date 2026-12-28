/**
 * Lo que una tarjeta de chat puede cambiar en un personaje ajeno (el DJ lo aplica por socket).
 * Todo lo que no figure aquí se rechaza. Sin dependencias de Foundry.
 */
const CONTADOR = /^system\.(stress|dark_hearts|recklessxp|gold|supply)\.value$/;
const CONMOCION = /^system\.attributes\.(brains|muscles|guts)\.shocked$/;

/** Un solo cambio por petición: un contador que sube sin pasar de su máximo, o una conmoción que se marca. */
export function cambioDeTarjetaValido(actor, cambios) {
  if (actor?.type !== "character" || !cambios || typeof cambios !== "object") return false;
  const pares = Object.entries(cambios);
  if (pares.length !== 1) return false;
  const [ruta, valor] = pares[0];
  if (CONMOCION.test(ruta)) return valor === true;
  const contador = actor.system?.[CONTADOR.exec(ruta)?.[1]];
  if (!contador || !Number.isInteger(valor)) return false;
  return valor >= (Number(contador.value) || 0) && valor <= Number(contador.max);
}
