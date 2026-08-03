import Link from "@docusaurus/Link";

type FamilyLink = {
  link: string;
  label: string;
};

export enum FamilyLinkType {
  ETICKET,
  ETICKET_NC,
  ETICKET_ND,
  ETICKET_Y_NOTAS,
  ETICKET_CTA_AJ,
  ETICKET_CTA_AJ_NC,
  ETICKET_CTA_AJ_ND,
  ETICKET_CTA_AJ_Y_NOTAS,
  EFACTURA,
  EFACTURA_NC,
  EFACTURA_ND,
  EFACTURA_Y_NOTAS,
  EFACTURA_CTA_AJ,
  EFACTURA_CTA_AJ_NC,
  EFACTURA_CTA_AJ_ND,
  EFACTURA_CTA_AJ_Y_NOTAS,
  EFACTURA_EXP,
  EFACTURA_EXP_NC,
  EFACTURA_EXP_ND,
  EFACTURA_EXP_Y_NOTAS,
  EREMITO,
  EREMITO_EXP,
  ERESGUARDO,
  EBOLETA,
  EBOLETA_NC,
  EBOLETA_ND,
  EBOLETA_Y_NOTAS,
}

const families: Record<FamilyLinkType, FamilyLink> = {
  [FamilyLinkType.ETICKET]: { link: "e-ticket", label: "e-Ticket" },
  [FamilyLinkType.ETICKET_NC]: {
    link: "e-ticket",
    label: "Nota de crédito de e-Ticket",
  },
  [FamilyLinkType.ETICKET_ND]: {
    link: "e-ticket",
    label: "Nota de débito de e-Ticket",
  },
  [FamilyLinkType.ETICKET_Y_NOTAS]: {
    link: "e-ticket",
    label: "e-Ticket y sus notas de corrección",
  },
  [FamilyLinkType.ETICKET_CTA_AJ]: {
    link: "e-ticket",
    label: "e-Ticket Cta. Aj.",
  },
  [FamilyLinkType.ETICKET_CTA_AJ_NC]: {
    link: "e-ticket",
    label: "Nota de crédito de e-Ticket Cta. Aj.",
  },
  [FamilyLinkType.ETICKET_CTA_AJ_ND]: {
    link: "e-ticket",
    label: "Nota de débito de e-Ticket Cta. Aj.",
  },
  [FamilyLinkType.ETICKET_CTA_AJ_Y_NOTAS]: {
    link: "e-ticket",
    label: "e-Ticket Cta. Aj. y sus notas de corrección",
  },
  [FamilyLinkType.EFACTURA]: { link: "e-factura", label: "e-Factura" },
  [FamilyLinkType.EFACTURA_NC]: {
    link: "e-factura",
    label: "Nota de crédito de e-Factura",
  },
  [FamilyLinkType.EFACTURA_ND]: {
    link: "e-factura",
    label: "Nota de débito de e-Factura",
  },
  [FamilyLinkType.EFACTURA_Y_NOTAS]: {
    link: "e-factura",
    label: "e-Factura y sus notas de corrección",
  },
  [FamilyLinkType.EFACTURA_CTA_AJ]: {
    link: "e-factura",
    label: "e-Factura Cta. Aj.",
  },
  [FamilyLinkType.EFACTURA_CTA_AJ_NC]: {
    link: "e-factura",
    label: "Nota de crédito de e-Factura Cta. Aj",
  },
  [FamilyLinkType.EFACTURA_CTA_AJ_ND]: {
    link: "e-factura",
    label: "Nota de débito de e-Factura Cta. Aj.",
  },
  [FamilyLinkType.EFACTURA_CTA_AJ_Y_NOTAS]: {
    link: "e-factura",
    label: "eFactura Cta. Aj. y sus notas de corrección",
  },
  [FamilyLinkType.EFACTURA_EXP]: {
    link: "e-factura-de-exportación",
    label: "e-Factura de exportación",
  },
  [FamilyLinkType.EFACTURA_EXP_NC]: {
    link: "e-factura-de-exportación",
    label: "Nota de crédito de e-Factura de exportación",
  },
  [FamilyLinkType.EFACTURA_EXP_ND]: {
    link: "e-factura-de-exportación",
    label: "Nota de débito de e-Factura de exportación",
  },
  [FamilyLinkType.EFACTURA_EXP_Y_NOTAS]: {
    link: "e-factura-de-exportación",
    label: "e-Factura de exportación y sus notas de corrección",
  },
  [FamilyLinkType.EREMITO]: { link: "e-remito", label: "e-Remito" },
  [FamilyLinkType.EREMITO_EXP]: {
    link: "e-remito-de-exportación",
    label: "e-Remito de exportación",
  },
  [FamilyLinkType.ERESGUARDO]: { link: "e-resguardo", label: "e-Resguardo" },
  [FamilyLinkType.EBOLETA]: { link: "e-boleta", label: "e-Boleta" },
  [FamilyLinkType.EBOLETA_NC]: {
    link: "e-boleta",
    label: "Nota de crédito de e-Boleta",
  },
  [FamilyLinkType.EBOLETA_ND]: {
    link: "e-boleta",
    label: "Nota de débito de e-Boleta",
  },
  [FamilyLinkType.EBOLETA_Y_NOTAS]: {
    link: "e-boleta",
    label: "e-Boleta y sus notas de corrección",
  },
};

export default function TipoComprobanteLink({
  family,
}: {
  family: FamilyLinkType;
}) {
  const familyLink = families[family];

  return (
    <Link to={`../../referencia/tipos-de-comprobantes#${familyLink.link}`}>
      {familyLink.label}
    </Link>
  );
}
