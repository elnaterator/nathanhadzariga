import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="mt-12 mb-4 text-3xl font-extrabold tracking-[-0.03em]">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mt-12 mb-3 text-2xl font-bold tracking-tight">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 mb-2 text-xl font-bold tracking-tight">{children}</h3>
    ),
    p: ({ children }) => <p className="mb-5 leading-[1.7]">{children}</p>,
    a: ({ href, children }) => (
      <a
        href={href}
        className="underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
    // Fenced blocks carry a className (language-*/hljs); only style inline code.
    code: ({ className, children }) =>
      className ? (
        <code className={`${className} font-mono text-sm`}>{children}</code>
      ) : (
        <code className="bg-rule px-1.5 py-0.5 font-mono text-[0.9em]">
          {children}
        </code>
      ),
    pre: ({ children }) => (
      <pre className="mb-6 overflow-x-auto bg-code p-5 text-sm">{children}</pre>
    ),
    ul: ({ children }) => <ul className="mb-5 ml-5 list-disc">{children}</ul>,
    ol: ({ children }) => (
      <ol className="mb-5 ml-5 list-decimal">{children}</ol>
    ),
    li: ({ children }) => <li className="mb-1.5 pl-1">{children}</li>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-foreground pl-5 text-lg text-muted">
        {children}
      </blockquote>
    ),
    table: ({ children }) => (
      <div className="mb-6 overflow-x-auto">
        <table className="w-full border-collapse text-left">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border-b-2 border-foreground px-3 py-2 font-bold">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border-b border-rule px-3 py-2">{children}</td>
    ),
    ...components,
  };
}
