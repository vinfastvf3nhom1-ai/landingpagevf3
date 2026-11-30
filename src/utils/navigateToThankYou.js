export function navigateToThankYou(formType, navigate) {
  const configuredUrl = import.meta.env.VITE_THANK_YOU_URL?.trim();

  if (configuredUrl) {
    try {
      const target = new URL(configuredUrl);
      if (target.protocol === "https:" || target.hostname === "localhost") {
        target.searchParams.set("type", formType);
        window.location.assign(target.href);
        return;
      }
    } catch {
      // Fall back to the local thank-you route when no valid URL is configured.
    }
  }

  navigate("/cam-on", { state: { formType } });
}
