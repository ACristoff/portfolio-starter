import { PortableText } from "next-sanity";
import { codeToHtml } from "shiki";
import { urlFor } from "@/sanity/lib/utils";
import Image from "next/image";

interface CodeBlock {
  _type: "code";
  _key: string;
  code?: string;
  language?: string;
  filename?: string;
}

interface SanityImageBlock {
  _type: "image";
  _key: string;
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type BodyValue = any[];

interface PortableTextBodyProps {
  value: BodyValue;
}

export async function PortableTextBody({ value }: PortableTextBodyProps) {
  const codeMap = new Map<string, string>();
  for (const block of value ?? []) {
    if (block._type === "code" && block.code) {
      try {
        const html = await codeToHtml((block as CodeBlock).code!, {
          lang: (block as CodeBlock).language ?? "text",
          theme: "tokyo-night",
        });
        codeMap.set(block._key as string, html);
      } catch {
        // Unsupported language fallback
      }
    }
  }

  return (
    <div>
      <PortableText
        value={value}
        components={{
          block: {
            h2: ({ children }) => (
              <h2 className="font-heading text-2xl font-bold text-foreground mt-10 mb-4">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">
                {children}
              </h3>
            ),
            h4: ({ children }) => (
              <h4 className="font-heading text-lg font-semibold text-foreground mt-6 mb-2">
                {children}
              </h4>
            ),
            normal: ({ children }) => (
              <p className="text-foreground/90 leading-relaxed mb-4">{children}</p>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-2 border-accent pl-4 my-6 text-muted italic">
                {children}
              </blockquote>
            ),
          },
          marks: {
            strong: ({ children }) => (
              <strong className="font-semibold text-foreground">{children}</strong>
            ),
            em: ({ children }) => <em className="italic">{children}</em>,
            code: ({ children }) => (
              <code className="text-accent bg-elevated px-1.5 py-0.5 rounded text-sm font-mono">
                {children}
              </code>
            ),
            link: ({ value: markValue, children }) => (
              <a
                href={markValue?.href}
                target={markValue?.blank ? "_blank" : undefined}
                rel={markValue?.blank ? "noopener noreferrer" : undefined}
                className="text-accent underline underline-offset-2 hover:text-accent-hover transition-colors"
              >
                {children}
              </a>
            ),
          },
          types: {
            code: ({ value: blockValue }) => {
              const block = blockValue as CodeBlock;
              const highlighted = codeMap.get(block._key);
              return highlighted ? (
                <div className="my-6 rounded-xl overflow-hidden text-sm border border-border">
                  {block.filename && (
                    <div className="bg-elevated px-4 py-2 text-xs text-muted border-b border-border font-mono">
                      {block.filename}
                    </div>
                  )}
                  <div
                    dangerouslySetInnerHTML={{ __html: highlighted }}
                    className="[&>pre]:p-5 [&>pre]:overflow-x-auto [&>pre]:m-0 [&>pre]:rounded-none"
                  />
                </div>
              ) : (
                <pre className="my-6 bg-surface border border-border rounded-xl p-5 overflow-x-auto text-sm font-mono text-foreground">
                  <code>{block.code}</code>
                </pre>
              );
            },
            image: ({ value: imgValue }) => {
              const img = imgValue as SanityImageBlock;
              if (!img?.asset) return null;
              const src = urlFor(img).width(900).quality(85).url();
              return (
                <figure className="my-8">
                  <div className="relative aspect-video overflow-hidden rounded-lg">
                    <Image
                      src={src}
                      alt={img.alt ?? "Image"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 900px"
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="mt-2 text-center text-sm text-muted">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              );
            },
          },
          list: {
            bullet: ({ children }) => (
              <ul className="list-disc list-inside space-y-1.5 mb-4 text-foreground/90">
                {children}
              </ul>
            ),
            number: ({ children }) => (
              <ol className="list-decimal list-inside space-y-1.5 mb-4 text-foreground/90">
                {children}
              </ol>
            ),
          },
          listItem: {
            bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
            number: ({ children }) => <li className="leading-relaxed">{children}</li>,
          },
        }}
      />
    </div>
  );
}
