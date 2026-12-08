'use client';

import React from 'react';
import { cn } from '../../../utils/cn';
import { unwrapLazyElement } from '../../../utils/unwrapLazyElement';

export interface StackCardItemProps {
  children: React.ReactElement<{ className?: string; style?: React.CSSProperties }>;
  className?: string;
}

const StackCardItem: React.FC<StackCardItemProps> = ({ children, className }) => {
  const childElement = unwrapLazyElement<StackCardItemProps['children']['props']>(children);

  if (!childElement) {
    return null;
  }

  return React.cloneElement(childElement, {
    className: cn('js-stack-cards__item', childElement.props?.className || '', className),
  });
};

StackCardItem.displayName = 'StackCardItem';
export default StackCardItem;
