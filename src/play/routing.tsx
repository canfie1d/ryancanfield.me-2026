import { forwardRef, type ComponentProps } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { fromPlayPath, toPlayPath } from "./paths";

/** useLocation, with the pathname the game expects (no /play prefix). */
export function usePlayLocation() {
  const location = useLocation();
  return { ...location, pathname: fromPlayPath(location.pathname) };
}

/** useNavigate for game paths: navigate({ to: "/about" }) goes to /play/about. */
export function usePlayNavigate() {
  const navigate = useNavigate();
  return ({ to }: { to: string }) => navigate({ to: toPlayPath(to) });
}

type PlayLinkProps = Omit<ComponentProps<"a">, "href"> & {
  to: string;
  viewTransition?: boolean;
};

/** Link for game paths: <PlayLink to="/about"> goes to /play/about. */
export const PlayLink = forwardRef<HTMLAnchorElement, PlayLinkProps>(function PlayLink(
  { to, ...props },
  ref,
) {
  return (
    <Link
      ref={ref}
      to={toPlayPath(to)}
      {...props}
    />
  );
});
