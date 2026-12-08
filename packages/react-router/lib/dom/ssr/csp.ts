import { useFrameworkContext } from "./components";

/**
 * Returns the CSP nonce for the current request, if present by <ServerRouter>.
 *
 * @example
 * import { unstable_useNonce as useNonce } from "react-router";
 *
 * let nonce = useNonce();
 * return <meta property="csp-nonce" nonce={nonce} suppressHydrationWarning />;
 *
 * @name unstable_useNonce
 * @public
 * @category Hooks
 * @mode framework
 * @returns The CSP nonce, if present.
 */
export function useNonce(): string | undefined {
  let context = useFrameworkContext();
  return context.nonce;
}
