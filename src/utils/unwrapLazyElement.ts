import React, { ReactElement } from 'react';

const REACT_LAZY_TYPE = Symbol.for('react.lazy');

interface LazyReactNode {
  $$typeof: symbol;
  _payload: unknown;
  _init: (payload: unknown) => unknown;
}

/**
 * Unwraps React Flight lazy chunk wrappers (`react.lazy`) passed from Server Components
 * and returns a valid `ReactElement` if present, or `null` otherwise.
 */
export function unwrapLazyElement<P>(node: unknown): ReactElement<P> | null {
  let current = node;
  while (
    typeof current === 'object' &&
    current !== null &&
    '$$typeof' in current &&
    (current as LazyReactNode).$$typeof === REACT_LAZY_TYPE &&
    typeof (current as LazyReactNode)._init === 'function'
  ) {
    current = (current as LazyReactNode)._init((current as LazyReactNode)._payload);
  }

  if (!current || !React.isValidElement(current)) {
    return null;
  }

  return current as ReactElement<P>;
}
