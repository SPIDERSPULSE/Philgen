import Link from "next/link";

type Props = {
  page: number;
  totalPages: number;
  basePath?: string;
};

export function BlogPagination({ page, totalPages, basePath = "/blog" }: Props) {
  if (totalPages <= 1) return null;

  const hrefFor = (p: number) => (p <= 1 ? basePath : `${basePath}?page=${p}`);

  const windowStart = Math.max(1, page - 2);
  const windowEnd = Math.min(totalPages, page + 2);
  const pages: number[] = [];
  for (let p = windowStart; p <= windowEnd; p += 1) pages.push(p);

  return (
    <nav className="philgen-pagination" aria-label="Blog pagination">
      <Link
        href={hrefFor(Math.max(1, page - 1))}
        className={`philgen-pagination__btn${page <= 1 ? " is-disabled" : ""}`}
        aria-disabled={page <= 1}
        tabIndex={page <= 1 ? -1 : undefined}
      >
        <i className="fas fa-chevron-left" aria-hidden /> Prev
      </Link>

      <ol className="philgen-pagination__list">
        {windowStart > 1 ? (
          <>
            <li>
              <Link href={hrefFor(1)} className="philgen-pagination__num">
                1
              </Link>
            </li>
            {windowStart > 2 ? <li className="philgen-pagination__ellipsis">…</li> : null}
          </>
        ) : null}
        {pages.map((p) => (
          <li key={p}>
            <Link
              href={hrefFor(p)}
              className={`philgen-pagination__num${p === page ? " is-current" : ""}`}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </Link>
          </li>
        ))}
        {windowEnd < totalPages ? (
          <>
            {windowEnd < totalPages - 1 ? (
              <li className="philgen-pagination__ellipsis">…</li>
            ) : null}
            <li>
              <Link href={hrefFor(totalPages)} className="philgen-pagination__num">
                {totalPages}
              </Link>
            </li>
          </>
        ) : null}
      </ol>

      <Link
        href={hrefFor(Math.min(totalPages, page + 1))}
        className={`philgen-pagination__btn${page >= totalPages ? " is-disabled" : ""}`}
        aria-disabled={page >= totalPages}
        tabIndex={page >= totalPages ? -1 : undefined}
      >
        Next <i className="fas fa-chevron-right" aria-hidden />
      </Link>
    </nav>
  );
}
