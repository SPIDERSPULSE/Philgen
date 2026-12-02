import Link from "next/link";

export function PageHeader({
  title,
  crumb,
}: {
  title: string;
  crumb?: string;
}) {
  return (
    <div className="page-header">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h2>{title}</h2>
          </div>
          <div className="col-12">
            <Link href="/">Home</Link>
            <Link href="#">{crumb || title}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
