import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

export default function SupportContact() {
  const { siteConfig } = useDocusaurusContext();

  const { supportEmail } = siteConfig.customFields as {
    supportEmail?: string;
  };

  return (
    <>
      contactar con nuestro equipo a través de{" "}
      {supportEmail ? (
        <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
      ) : (
        "los canales habituales de soporte"
      )}
      .
    </>
  );
}
