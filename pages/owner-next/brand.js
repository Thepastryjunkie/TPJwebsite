export const artwork = Object.freeze({
  logo: '/images/brand/TPJLogoBubbleHorizontal.png',
  welcome: '/images/brand/TPJMascotSweetToothWelcome.png',
  apron: '/images/brand/TPJMascotNameApron.png',
  cakes: '/images/brand/TPJMascotCupcakeCake.png',
  drip: '/images/animations/TPJChocolateDrip.png',
  sprinkles: '/images/animations/TPJSprinklesShadow.png',
});
export function ornament(slot) {
  return `<img class="tpj-art tpj-${slot}" alt="" aria-hidden="true" src="${artwork[slot]}">`;
}
