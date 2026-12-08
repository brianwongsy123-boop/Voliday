import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">This path doesn&apos;t lead anywhere yet</h1>
      <p className="lede mx-auto mt-4 max-w-xl">The page you&apos;re looking for may have moved. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/programmes" className="btn-ghost">Find a programme</Link>
      </div>
    </div>
  );
}
