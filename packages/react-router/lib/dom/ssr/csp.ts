import { useFrameworkContext } from "./components";

/**
 * Returns the [Content Security Policy (CSP)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)
 * [`nonce`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/nonce)
 * passed to {@link ServerRouter | `<ServerRouter nonce>`} for the current
 * request.
 *
 * This value is only available during server-side rendering (SSR) and is always
 * `undefined` on the client. Include `suppressHydrationWarning` when passing it
 * to custom elements (such as `<script>`, `<style>`, or `<meta>`) to avoid
 * hydration mismatches and preserve the server-rendered `nonce`.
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
 * @returns The CSP nonce during SSR, or `undefined` if not set or on the client.
 */
export function useNonce(): string | undefined {
  let context = useFrameworkContext();
  return context.nonce;
}
