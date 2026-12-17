import { useState } from 'react';
import { PLACEHOLDER_IMAGE, cx } from '../../lib/utils';

export default function ProductImage({ src, alt = '', className = '' }) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed || !src ? PLACEHOLDER_IMAGE : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cx('h-full w-full object-cover', className)}
    />
  );
}
