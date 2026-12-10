import Image, { type ImageProps } from 'next/image';
import { cn } from '@/lib/utils';

/** Dark-theme twin of a generated project banner: /images/projects/x.webp -> /images/projects/x-dark.webp */
function darkVariant(src: string) {
  return src.startsWith('/images/projects/') ? src.replace(/\.webp$/, '-dark.webp') : null;
}

/**
 * Project banner that swaps to its dark-theme render when <html> has the `dark` class.
 * Both images are in the DOM; CSS hides the one for the inactive theme.
 */
export function ProjectImage({ src, className, ...props }: ImageProps & { src: string }) {
  // Avoid a variable named `dark` here: Tailwind scans this file, and negating it creates an
  // important-modifier candidate for the `.dark` class, which breaks the generated CSS.
  const darkSrc = darkVariant(src);
  if (darkSrc === null) return <Image src={src} className={className} {...props} />;
  return (
    <>
      <Image src={src} className={cn(className, 'dark:hidden')} {...props} />
      <Image src={darkSrc} className={cn(className, 'hidden dark:block')} {...props} />
    </>
  );
}
