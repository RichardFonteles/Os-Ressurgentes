// Agenda aberta: conversa individual primeiro, datas combinadas a partir dela.
// Só habilite vendas depois de validar checkout, agenda e condições de participação.
export const launchConfig = {
  participantsPerRound: 4,
  minimumParticipants: 1,
  agendaAberta: true,
  eventPlatform: "Zoom",
  refundEmail: "rafonteles@gmail.com",
  checkoutUrl: "",
  salesApproved: false,
  contactUrl:
    "https://wa.me/5585989509493?text=EU%20DECIDO.%20Quero%20conversar%20sobre%20meu%20pr%C3%B3ximo%20passo%20nos%20Ressurgentes",
  instagram: [
    { label: "@heroi.me", url: "https://www.instagram.com/heroi.me/" },
    { label: "@richardfonteles1", url: "https://www.instagram.com/richardfonteles1/" },
  ],
};

export function approvedCheckoutUrl() {
  if (!launchConfig.salesApproved || !launchConfig.checkoutUrl) return null;
  try {
    const url = new URL(launchConfig.checkoutUrl);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}
