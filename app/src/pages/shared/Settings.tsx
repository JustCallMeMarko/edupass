import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function Settings() {
  const { pathname } = useLocation();
  const search = new URLSearchParams({ from: pathname.replace(/\/$/, "") }).toString();

  return (
    <div className="space-y-6">
      <h1 className="heading">Settings</h1>
      <section aria-labelledby="settings-legal-heading" className="space-y-3">
        <h2 id="settings-legal-heading" className="text-base font-semibold">
          Legal
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link to={{ pathname: ROUTES.TERMS, search }} />}
          >
            Terms and Conditions
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link to={{ pathname: ROUTES.PRIVACY, search }} />}
          >
            Privacy Policy
          </Button>
        </div>
      </section>
    </div>
  );
}
